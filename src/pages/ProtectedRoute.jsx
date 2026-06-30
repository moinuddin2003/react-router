import React from "react";
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";

  if (!isAuthenticated) {
    return (
      <>
        <h1>You are not authorized to access this page. Please Login</h1>
        <Navigate to="/auth/Login" replace={true} />
      </>
    );
  }
  return <Outlet />;
};

export default ProtectedRoute;
