import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./pages/home";
import OrderPizza from "./pages/orderpizza";
import BuildPizza from "./pages/buildpizza";
import Offers from "./pages/coupons";

import Cart from "./pages/cart";

function App() {
  // Cart State
  const [cart, setCart] = useState([]);

  // Coupon State
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Add Pizza to Cart
  const addToCart = (pizza) => {
    const existing = cart.find((item) => item.id === pizza.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === pizza.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...pizza, quantity: 1 }]);
    }

    alert(`${pizza.name} added to cart!`);
  };

  // Increase Quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove Item from Cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Clear Cart After Successful Order
  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  return (
    <BrowserRouter>
      <Navbar cartCount={cart.length} />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Order Pizza */}
        <Route
          path="/order"
          element={<OrderPizza addToCart={addToCart} />}
        />

        {/* Build Your Own Pizza */}
        <Route
          path="/build"
          element={<BuildPizza addToCart={addToCart} />}
        />

        {/* Offers Page */}
        <Route
          path="/offers"
          element={
            <Offers setAppliedCoupon={setAppliedCoupon} />
          }
        />

        {/* Cart Page */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
              appliedCoupon={appliedCoupon}
              clearCart={clearCart}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;