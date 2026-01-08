import React, { useState } from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
// import axios from "axios";
// import ENV from "../env";
// import { encrypt } from "../encrypter";



const ResetPassword = () => {
  axios.defaults.withCredentials = true;

  const axios = require("axios");

  const [submitting, setSubmitting] = useState(false);
  const [resetDone, setResetDone] = useState("");
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [newPswd, setNewPswd] = useState("");
  const [confirmPswd, setConfirmPswd] = useState("");
  const [resetToken, setResetToken] = useState("");
  // const passwordResetUrl = `${ENV.BACKEND_URL}/resetpswd`;
  const passwordResetUrl = `http://localhost:8000/resetpswd`;

  const updateUsername = (e) => {
    setUsername(e.target.value);
  };

  const updateNewPswd = (e) => {
    setNewPswd(e.target.value);
  };

  const updateConfirmPswd = (e) => {
    setConfirmPswd(e.target.value);
  };

  const updateResetToken = (e) => {
    setResetToken(e.target.value);
  };

  const submitNow = (e) => {
    e.preventDefault();

    setSubmitting(true);
    setError("");

    const { userName, newPassword, confirmPassword, resetToken } = e.target;
    // const credential = {
    //   "userName": encrypt(userName.value),
    //   "newPassword": encrypt(newPassword.value),
    //   "confirmPassword": encrypt(confirmPassword.value),
    //   "resetToken": encrypt(resetToken.value)
    // };
    const credential = {
      "userName": userName.value,
      "newPassword": newPassword.value,
      "confirmPassword": confirmPassword.value,
      "resetToken": resetToken.value
    };

    const options = {
      headers: { "Content-Type": "application/json" }
    };
    axios.post(passwordResetUrl, JSON.stringify(credential), options)
      .then(response => {
        setResetDone(true);
        setSubmitting(false);
        setUsername("");
        setNewPswd("");
        setConfirmPswd("");
        setResetToken("");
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
        setResetDone(false);
        setSubmitting(false);
        setError(errmsg);
      });
  }

  return (
    <div className="container mt-5">
      <form className="form" method="post" onSubmit={submitNow}
        style={styles.form}
      >

          <Box variant="outlined" className="box">
            <Typography component="h1" variant="h3" gutterBottom>Reset Password</Typography>
            <Typography component="p" gutterBottom>Reset-Password page for IMS App</Typography>
          </Box>

          {error && (
            <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
          )}

            <TextField required className="text-field" margin="normal" name="userName" label="Email address" value={username} onChange={updateUsername} />
            <TextField required className="text-field" margin="normal" name="newPassword" label="New password" type="password" value={newPswd} onChange={updateNewPswd} />
            <TextField required className="text-field" margin="normal" name="confirmPassword" label="Confirm password" type="password" value={confirmPswd} onChange={updateConfirmPswd} />
            <TextField required className="text-field" margin="normal" name="resetToken" label="Token provided in recovery email" type="password" value={resetToken} onChange={updateResetToken} />
            <Box mb={6}>
              <Button disabled={submitting} type="submit" variant="contained" color="primary">
                {submitting && <CircularProgress size={24} className="button-progress" />}
                {submitting ? "Submitting ..." : "Submit"}
              </Button>
            </Box>
          </form>
          <div className="msg">
            {resetDone ?
              <div className="successm">
                <em>
                  <br />Your password has been reset.
                    <a href="/login" style={{ "margin": "0 auto" }}>&nbsp;Login Now</a>
                </em>
              </div> : <div className="errorm">{error}</div>}
          </div>

  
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

export default ResetPassword;
