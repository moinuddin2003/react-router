import React from "react";
import { Outlet } from "react-router";

const layout = () => {
  return (
    <div>
      <h1>Showing App Layout</h1>
      <Outlet />
    </div>
  );
};

export default layout;
