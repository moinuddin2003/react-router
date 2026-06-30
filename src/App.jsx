import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
// import "./App.css";
import Layout from "./pages/Layout";

import { Routes, Route } from "react-router";
import Signup from "./auth/Signup";
import Login from "./auth/Login";
import About from "./pages/About";
import Product from "./pages/Product";
import ProductDetail from "./pages/ProductDetail";
import Contact from "./pages/Contact";
import Service from "./pages/Service";
import Home from "./pages/Home";
import AuthLayout from "./auth/AuthLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="product">
          <Route index element={<Product />} />
          <Route path=":id" element={<ProductDetail />} />
        </Route>
        <Route path="service" element={<Service />} />
      </Route>

      <Route path="auth" element={<AuthLayout />}>
        <Route path="Login" element={<Login />} />
        <Route path="Signup" element={<Signup />} />
      </Route>

      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
}

export default App;
