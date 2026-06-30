import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav
      style={{
        backgroundColor: "#eee",
        padding: "10px",
        display: "flex",
        gap: "15px",
        justifyContent: "center",
      }}
    >
      <Link
        to="/"
        style={{ fontWeight: "bold", textDecoration: "none", color: "#333" }}
      >
        Home
      </Link>
      <Link
        to="/about"
        style={{ fontWeight: "bold", textDecoration: "none", color: "#333" }}
      >
        About
      </Link>
      <Link
        to="/service"
        style={{ fontWeight: "bold", textDecoration: "none", color: "#333" }}
      >
        Services
      </Link>
      <Link
        to="/product"
        style={{ fontWeight: "bold", textDecoration: "none", color: "#333" }}
      >
        Products
      </Link>
      <Link
        to="/contact"
        style={{ fontWeight: "bold", textDecoration: "none", color: "#333" }}
      >
        Contact
      </Link>
      <Link
        to="/auth/login"
        style={{
          fontWeight: "bold",
          textDecoration: "none",
          color: "#007bff",
          marginLeft: "20px",
        }}
      >
        Login
      </Link>
    </nav>
  );
};

export default Navbar;
