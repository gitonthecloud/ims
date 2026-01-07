import { Link } from "react-router-dom";

export default function Admin() {

  return (
    <div>
      <h4>Administration</h4>
      {/* Defines links to click on to get to different admin functions */}
      <nav style={{ padding: "10px", background: "#eee", marginTop: '4px' }}>
        <Link to="/users" style={{ marginLeft: "10px" }}>Users</Link>
        <Link to="/settings" style={{ marginLeft: "10px" }}>Settings</Link>
        <Link to="/web" style={{ marginLeft: "10px" }}>Web</Link>
        <Link to="/mobile" style={{ marginLeft: "10px" }}>Mobile</Link>
      </nav>
    </div>
  );
}

const styles = {
 
}