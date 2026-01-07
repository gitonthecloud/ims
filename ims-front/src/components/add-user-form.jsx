import React, { useState } from "react";

export default function AddUserForm({ onAdd }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !role || !email || !password) return;

    onAdd({ name, role: Number(role), email, password });
    setName("");
    setRole(0);
    setEmail("")
    setPassword("");
  };

  return (
    <div>
      <form style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="text"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </form>
      <button style={styles.button} type="submit"
                onClick={handleSubmit}>
        Add User
      </button>
    </div>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    borderRadius: "6px",
    border: "none",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
    margin: "6px auto"
  }
};
