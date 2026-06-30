import React from "react";
import { Link } from "react-router";

const Product = () => {
  const productsArray = [
    { id: 1, name: "Laptop", price: "$999" },
    { id: 2, name: "Phone", price: "$499" },
    { id: 3, name: "Headphones", price: "$199" }
  ];

  return (
    <div>
      <h2>Our Products</h2>
      <ul>
        {productsArray.map((prod) => (
          <li key={prod.id} style={{ margin: "10px 0" }}>
            {prod.name} - 
            {/* Navigates to /product/1, /product/2, etc. */}
            <Link to={`/product/${prod.id}`} style={{ marginLeft: "10px" }}>
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Product;