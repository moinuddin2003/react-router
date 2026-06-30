import React from "react";
import { Outlet } from "react-router";
import Header from "../componenets/Header";
import Navbar from "../componenets/Navbar";
import Footer from "../componenets/Footer";

const Layout = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Layout;
