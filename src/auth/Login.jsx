import React from "react";
import { Link } from "react-router";
import signup from "./Signup";

const Login = () => {
  return (
    <div>
      <h1>Login</h1>
      <p>
        Don't have an account!
        <br />
        <Link to="/signup">Click here to Register</Link>
      </p>
    </div>
  );
};

export default Login;
