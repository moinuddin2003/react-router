import React from "react";
import { Link, useNavigate } from "react-router";

const Login = () => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!savedUser) {
      alert("No registered user found. Please sign up first.");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      alert("Login Successful!");
      localStorage.setItem("isAuthenticated", "true");
      navigate("/contact");
    } else {
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div>
      <h2>Login Screen</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />
        <button type="submit">Log In</button>
      </form>
      <br />
      <br />
      <Link to="/auth/Signup">Don't have an account? Sign Up</Link>
    </div>
  );
};

export default Login;
