import { useEffect, useState } from 'react';
import { isAuthenticatedAtom } from './user-session';
import { useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";


export default function Register() {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
    setSubmitting(true);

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
      await registerAPI({ username, email, password });
      setRegistered(true);
      alert("Registration successful!\nPlease login again.");
    } catch(err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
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
      <form className="form" method="post" onSubmit={handleSubmit}
        style={styles.form}
      >
        <Box variant="outlined" className="box">
          <Typography component="h1" variant="h3" gutterBottom>Sign Up</Typography>
          <Typography component="p" gutterBottom>Sign-Up page for IMS App</Typography>
        </Box>


        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}

        <div style={styles.field}>
          <TextField required className="text-field" margin="normal" name="name"
            label="User name" type="text" value={username} onChange={nameChanged} />
        </div>

        <div style={styles.field}>
          <TextField required className="text-field" margin="normal" name="email"
            label="Email Address" type="email" value={email} onChange={emailChanged} />
        </div>

        <div style={styles.field}>
          <TextField required className="text-field" margin="normal" name="password"
            label="Password" type="password" value={password} onChange={passwordChanged} />
        </div>

        <Button disabled={submitting} type="submit" variant="contained" color="primary"
          style={{
            fontWeight: "bold",


          }}
        >
          {submitting && <CircularProgress size={24} className="button-progress" />}
          {submitting ? "Signing up ..." : "SIGN UP"}
        </Button>

        <a className="forgotPswd" href={'/forgot-password'}>Forgot password?</a>
      </form>
    </div>
  );
}



// public/css/styles.css does not work. Need to keep this for now
const styles = {
  form: {
    width: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "2px solid #ccc",
    borderRadius: "20px"
  }
};