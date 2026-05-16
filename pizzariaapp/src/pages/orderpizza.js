// src/pages/orderpizza.js

import React, { useEffect, useState } from "react";
import axios from "axios";
import PizzaCard from "../components/pizzacard";

function OrderPizza({ addToCart }) {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/pizzas")
      .then((res) => {
        setPizzas(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching pizzas:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <h4>Loading pizzas...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Heading */}
      <h2 className="text-center fw-bold mb-5">
        🍕 Order Your Favorite Pizza
      </h2>

      {/* Pizza Grid */}
      {pizzas.length === 0 ? (
        <p className="text-center">No pizzas found.</p>
      ) : (
        <div className="row g-4 justify-content-center">
          {pizzas.map((pizza) => (
            <div
              key={pizza._id}
              // This controls the 3-per-row grid layout on medium/large screens
              className="col-12 col-sm-6 col-md-4 d-flex"
            >
              <PizzaCard
                pizza={pizza}
                addToCart={addToCart}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderPizza;