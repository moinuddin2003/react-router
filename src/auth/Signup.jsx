import React from "react";
import { Link } from "react-router";
import login from "./Login";
const Signup = () => {
  return (
    <div>
      <h1>SignUp</h1>
      <p>
        Already a User?
        <br />
        <Link to="/login ">Click here to Log in</Link>
      </p>
    </div>
  );
};

export default Signup;
