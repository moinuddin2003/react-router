import React from "react";
import { useParams, Link } from "react-router";

const ProductDetail = () => {
  // Grab the exact variable name defined in your App.jsx route path (":id")
  const { id } = useParams();

  return (
    <div>
      <h2>Product Detail Page</h2>
      <p style={{ fontSize: "18px", fontWeight: "bold" }}>
        You are looking at the details for Product ID: <span style={{ color: "#007bff" }}>{id}</span>
      </p>
      <Link to="/product">← Back to Products</Link>
    </div>
  );
};

export default ProductDetail;