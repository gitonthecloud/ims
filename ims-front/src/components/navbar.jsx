import { Link } from "react-router-dom";
import logo from '../logo.svg';
import { userAtom, isAuthenticatedAtom } from './user-session';
import { useResetAtom } from "jotai/utils";
import { useAtomValue } from 'jotai';


export default function Navbar() {
  const resetUser = useResetAtom(userAtom);
  const currentUser = useAtomValue(userAtom);
  const isAuthenticated = useAtomValue(isAuthenticatedAtom);

  return (
    <div>
      {/* Defines links to click on to get to different routes */}
      <nav style={{ padding: "10px", background: "#eee" }}>
        <img src={logo} className="App-logo" alt="logo" style={{ height: "40px", verticalAlign: "middle", marginRight: "10px" }} />
        <Link to="/" style={{ marginLeft: "10px" }}>Home</Link>
        <Link to="/about" style={{ marginLeft: "10px" }}>About</Link>
        <Link to="/login" style={{ marginLeft: "10px" }}>Login</Link>
        <Link to="/" onClick={resetUser} style={{ marginLeft: "10px" }}>Logout</Link>
        <Link to="/register" style={{ marginLeft: "10px" }}>Register</Link>
      </nav>
      { isAuthenticated &&
        <div>current user: <p>{currentUser.username}</p></div>
      }
    </div>
  );
}

const styles = {
 
}