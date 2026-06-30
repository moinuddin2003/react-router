import React from "react";

const Signup = () => {
  return (
    <div>
      <h2>Create an Account</h2>
      <input type="text" placeholder="Full Name" />
      <br />
      <br />
      <input type="email" placeholder="Email" />
      <br />
      <br />
      <input type="password" placeholder="Password" />
      <br />
      <br />
      <button>Register</button>
    </div>
  );
};

export default Signup;
