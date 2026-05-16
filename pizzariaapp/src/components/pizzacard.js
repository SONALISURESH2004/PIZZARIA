// src/components/pizzacard.js

import React from "react";
import menuPizza from "../assets/menu-p.png";

const images = {
  "menu-p": menuPizza
};

function PizzaCard({ pizza, addToCart }) {
  const handleAddToCart = () => {
    if (typeof addToCart === "function") {
      addToCart(pizza);
    } else {
      console.error("addToCart is not a function");
    }
  };

  return (
    // Removed the col-md-4 wrapper here to prevent double-nesting issues
    <div className="card h-100 shadow-sm w-100">
      <img
        src={images[pizza.image] || pizza.image}
        alt={pizza.name}
        className="card-img-top"
        style={{ 
          height: "160px",     // Reduced vertical height
          width: "100%",       // Increased horizontal width to fill the card
          objectFit: "cover"   // Keeps the aspect ratio crisp and un-squished
        }}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{pizza.name}</h5>
        <p className="card-text text-muted">{pizza.description}</p>
        <p className="fw-bold text-danger mt-auto mb-3">₹{pizza.price}</p>

        <button
          className="btn btn-danger w-100"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default PizzaCard;