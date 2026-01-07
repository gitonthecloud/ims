import { useEffect, useState, memo, useCallback, Suspense } from "react";
import '../App.css';
import AddUserForm from "./add-user-form";
import { useAtomValue } from 'jotai';
import { userAtom } from './user-session';

const API_URL = "http://127.0.0.1:8000/users/";


// WARNING: The memoization MUST BE outside the
// component's render function. Otherwise, it
// does not work.
const areEqual = (prevProps, nextProps) => {
  // NOTE: The sub property name must be correct
  // for this comparison to work properly!
  // return (
  //   prevProps.user.id === nextProps.user.id &&
  //   prevProps.user.name === nextProps.user.name &&
  //   prevProps.user.role === nextProps.user.role &&
  //   prevProps.user.email === nextProps.user.email &&
  //   prevProps.user.password === nextProps.user.password
  // );
  return prevProps === nextProps;

}
const User = memo(({ user, onDelete }) => {
  console.log('rendering user', user.id);
  return (
    <tr key={user.id}>
      <td>{user.name}</td>
      <td>{user.role}</td>
      <td>{user.email}</td>
      <td><button onClick={() => onDelete(user.id)} style={styles.button}>Delete</button></td>
    </tr>
  );
}, areEqual);


function Users() {  
  const [users, setUsers] = useState([]);
  const [userChange, setUserChange] = useState(false);
  const [error, setError] = useState();
  const user = useAtomValue(userAtom);
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + user.access_token
  };

  const fetchUsers = useCallback ( async () => {
    const res = await fetch(API_URL, {
      method: 'GET',
      headers: headers,
      credentials: 'include', // Ensures cookies are sent
      });
    if (!res.ok) {
      // throw new Error(`HTTP error! Status: ${res.status}`);
      console.log('HTTP error while fetching products!');
      
      setError(res.status + ' ' + res.statusText);
      setUsers([]);
    } else {

      // Parse JSON data
      const result = await res.json();

      // TODO: This might be incorrect, this might be the cause
      // of all items renders every time
      setUsers(result);
    }

  }, []); // No dependencies → function reference stays the same

  const addUser = async ({ name, description, quantity, price}) => {
    await fetch(API_URL, {
      method: 'POST',
      headers: headers,
      credentials: 'include', // Ensures cookies are sent
      body: JSON.stringify({ name, description, quantity, price })
    });
    setUserChange(true);
  };


  // Without useCallback, this function would be recreated on every render
  // of this component, causing ProductItem to re-render unnecessarily.
  const deleteUser = useCallback( async (id) => {
    await fetch(`${API_URL}${id}`, {
      method: 'DELETE',
      headers: headers,
      credentials: 'include', // Ensures cookies are sent
    });
    setUserChange(true);
  }, []); // No dependencies → function reference stays the same

  useEffect(() => {
    if (userChange) {
      setUserChange(false);
    }

    fetchUsers();

  }, [userChange, fetchUsers]);

  return (
    <Suspense fallback={<div>Loading Users...</div>}>
      <div style={{ padding: "20px" }}>
        <h2>Users</h2>
        <AddUserForm onAdd={addUser} />

        <div style={styles.card}>
          <table>
            <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
            </tr>
            </thead>
            <tbody>
              {
                !error &&
                users.map(user => <User key={user.id} user={user} onDelete={deleteUser} />)
              }
            </tbody>
          </table>
          {error && (
            <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
          )}
        </div>
      </div>
    </Suspense>
  );
}

const styles = {
  list: {
    marginTop: "6px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "10px",
    background: "#fafafa",
  },
  user: {
    display: 'flex',
    margin: '6px 20px',
    textAlign: 'left',
    cursor: "pointer"
  }
};

export default Users;
