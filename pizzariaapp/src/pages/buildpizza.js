import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BuildPizza({ addToCart }) {
  const [ingredients, setIngredients] = useState([]);
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  // Fetch ingredients from backend API
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/ingredients")
      .then((response) => {
        setIngredients(response.data);
      })
      .catch((error) => {
        console.error("Error fetching ingredients:", error);
      });
  }, []);

  // Select / deselect ingredient
  const toggleIngredient = (ingredient) => {
    const exists = selected.find(
      (item) => (item.id || item._id) === (ingredient.id || ingredient._id)
    );

    if (exists) {
      setSelected(
        selected.filter(
          (item) => (item.id || item._id) !== (ingredient.id || ingredient._id)
        )
      );
    } else {
      setSelected([...selected, ingredient]);
    }
  };

  // Calculate total price
  const total = selected.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  // Build custom pizza and add to cart
  const handleBuildPizza = () => {
    if (selected.length === 0) {
      alert("Please select at least one ingredient.");
      return;
    }

    const customPizza = {
      id: Date.now(),
      name: "Custom Pizza",
      price: total,
      quantity: 1,
      description: selected
        .map((item) => item.tname)
        .join(", ")
    };

    addToCart(customPizza);
    alert("Custom Pizza added to cart successfully!");
    navigate("/cart");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Customize Your Pizza</h2>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Ingredient</th>
            <th>Price (₹)</th>
            <th>Add</th>
          </tr>
        </thead>

        <tbody>
          {ingredients.map((ingredient) => (
            <tr key={ingredient.id || ingredient._id}>
              <td>{ingredient.tname}</td>
              <td>₹{ingredient.price}</td>
              <td className="text-center">
                <input
                  type="checkbox"
                  checked={selected.some(
                    (item) =>
                      (item.id || item._id) ===
                      (ingredient.id || ingredient._id)
                  )}
                  onChange={() => toggleIngredient(ingredient)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-4">
        <h5>Selected Ingredients:</h5>
        <p>
          {selected.length > 0
            ? selected.map((item) => item.tname).join(", ")
            : "None"}
        </p>

        <h4>Total Price: ₹{total}</h4>

        <button
          className="btn btn-dark mt-2"
          onClick={handleBuildPizza}
        >
          Build Your Pizza
        </button>
      </div>
    </div>
  );
}

export default BuildPizza;