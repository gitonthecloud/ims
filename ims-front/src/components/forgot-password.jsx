import React, { useState } from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
// import axios from "axios"; // this cause import error, use the require method instead
// import ENV from "../env";
// import { encrypt, decrypt } from "../encrypter";



const ForgotPassword = () => {

  // This require method must be done inside a function
  const axios = require("axios");

  // axios.defaults.withCredentials = true;


  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [displayEmail, setDisplayEmail] = useState("");
  const [error, setError] = useState("");
  // const passwordResetUrl = `${ENV.BACKEND_URL}/forgotpswd`;
  const passwordResetUrl = `http://localhost:8000/forgot-password`;

  const updateRecoveryEmail = (e) => {
    setRecoveryEmail(e.target.value);
    setDisplayEmail(e.target.value);
  }

  const sendNow = (e) => {
    e.preventDefault();

    setResetSent(false);
    setSubmitting(true);
    setError("");

    const { email } = e.target;
    setRecoveryEmail(email.value);
    const credential = {
      // "email": encrypt(email.value)
      "email": email.value
    };

    const options = {
      headers: { "Content-Type": "application/json" }
    };
    console.log(passwordResetUrl);
    axios.post(passwordResetUrl, JSON.stringify(credential), options)
      // axios.post(passwordResetUrl, credential, options)
      .then(response => {
        setResetSent(true);
        setSubmitting(false);
        setRecoveryEmail("");
      })
      .catch(err => {
        console.log(err);
        let errmsg = "";
        if (err.response) {
          errmsg = err.response.data.message ? err.response.data.message : err.response.data;
        } else if (err.request) {
          errmsg = err.request.data ? err.request.data : "No response";
        } else {
          errmsg = err.message ? err.message : "Unknown error";
        }
        setResetSent(false);
        setSubmitting(false);
        setRecoveryEmail("");
        setDisplayEmail("");
        setError(errmsg);
      });
  }

  return (
    <div className="container mt-5">
      <main className="" style={styles.form}>
        <div className="paper">
          <Box variant="outlined" className="box">
            <Typography component="h1" variant="h3" gutterBottom>Forgot Password</Typography>
            <Typography component="p" gutterBottom>Forgot-Password page for IMS App</Typography>
          </Box>
          <form className="form" method="post" onSubmit={sendNow}>
            <TextField required className="text-field" margin="normal" name="email" label="Email Address" type="email" value={recoveryEmail} onChange={updateRecoveryEmail} />
            <Box mb={6}>
              <Button disabled={submitting} type="submit" variant="contained" color="primary">
                {submitting && <CircularProgress size={24} className="button-progress" />}
                {submitting ? "Sending ..." : "Send"}
              </Button>
            </Box>
          </form>
          <div className="msg">
            {resetSent ? <div className="successm">A recovery email has been sent to {displayEmail}. Please follow further instructions in that email.</div> : <div className="errorm">{error}</div>}
          </div>
        </div>
      </main>
    </div>
  );

}

const styles = {
  form: {
    width: "400px",
    margin: "50px auto",
    padding: "20px",
    border: "2px solid #ccc",
    borderRadius: "20px"
  }
};

export default ForgotPassword;
