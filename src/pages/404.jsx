import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <>
      <h2
        style={{
          color: "red",
          textAlign: "center",
          lineHeight: "1.5",
          marginTop: "50px",
        }}
      >
        Oops! Page Not Found. <br /> We can't seem to find the page you're
        looking for. <br /> It might have been moved or deleted.
        <br />
        <Link to="/">[Back to Homepage]</Link>
      </h2>
    </>
  );
};

export default NotFound;
