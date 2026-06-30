import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div
      style={{ display: "flex", height: "100vh", backgroundColor: "#f0f2f5" }}
    >
      {/* A shared sidebar or banner just for auth pages */}
      <div
        style={{
          flex: 1,
          backgroundColor: "#007bff",
          color: "white",
          padding: "20px",
        }}
      >
        <h1>Welcome to Our App</h1>
        <p>Please log in or sign up to continue.</p>
      </div>

      {/* This is where Login or Signup UI will automatically inject itself */}
      <div style={{ flex: 1, padding: "40px" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
