import { useEffect, useState } from 'react';
import { userAtom, isAuthenticatedAtom } from './user-session';
import { useSetAtom, useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';


export default function Register() {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const isAuthenticated = useAtomValue(isAuthenticatedAtom);

  const navigate = useNavigate(); // programmatically navigate

  // Email validation regex (basic)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nameChanged = (e) => setUserName(e.target.value);
  const emailChanged = (e) => setEmail(e.target.value);
  const passwordChanged = (e) => setPassword(e.target.value);

  async function registerAPI({ username, email, password }) {
    const url = 'http://localhost:8000/register';
    await fetch(url, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      credentials: 'include', // Ensures cookies are sent
      body: JSON.stringify({name: username, email: email, password: password})
      })
      .then(response => {

        if (!response.ok) {
          throw Error(response.statusText)
        }
        return response.json();
      })
      .then((data) => {


      });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    try {
      setLoading(true);
      await registerAPI({ username, email, password });
      setRegistered(true);
      alert("Registration successful!\nPlease login again.");
    } catch(err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (registered) {
      setRegistered(false);
      navigate('/login');
    }
  }, [registered, navigate]);

  return (
    <div>
      <form
        style={styles.form}
      >
        <h2>Register</h2>

        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}

        <div style={styles.field}>
          <label>Name</label>
          <input
            type="text"
            required
            value={username}  // html input controlled by React state
            onChange={nameChanged}
            placeholder='Enter name here'
          />    
        </div>
        <div style={styles.field}>
          <label>Email</label>
          <input
            type="email"
            required
            value={email}  // html input controlled by React state
            onChange={emailChanged}
            placeholder='Enter email here'
          />    
        </div>
        <div style={styles.field}>
          <label>Password</label>
          <input
            type="password"
            required
            value={password} // html input controlled by React state
            onChange={passwordChanged}
            placeholder='Enter password here'
          />    
        </div>
        <button
          type="submit"
          onClick={handleSubmit}
          style={{
            width: "100px",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            textAlign: "center",
            marginTop: "40px"
          }}
        >
          {loading ? "Registering..." : "GO"}
        </button>
      </form>
    </div>
  );

}


// Simple inline styles for demo purposes
const styles = {
  form: {
    width: "400px",

    margin: "50px auto",
    padding: "20px",
    border: "2px solid #ccc",
    borderRadius: "20px",
    fontFamily: "Arial, sans-serif",
  },
  field: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column"
  },
};