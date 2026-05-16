import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo p.png"; // change filename if needed

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        {/* Logo */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center"
        >
          <img
            src={logo}
            alt="Pizzaria Logo"
            width="50"
            height="50"
            className="me-2 rounded-circle"
          />
          <span className="fw-bold fs-4">Pizzaria</span>
        </Link>

        {/* Menu Links */}
        <ul className="navbar-nav ms-auto d-flex flex-row align-items-center gap-3">
          <li className="nav-item">
            <Link className="nav-link text-white" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/order">
              Order Pizza
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/build">
              Build Ur Pizza
            </Link>
          </li>

 <li className="nav-item">
  <Link className="nav-link text-white" to="/offers">
    Offers
  </Link>
</li>
          {/* Yellow Cart Button */}
          <li className="nav-item">
            <Link
              to="/cart"
              className="btn btn-warning fw-bold text-dark px-3"
            >
              🛒 Shopping Cart
            </Link>
          </li>
        </ul>
      </div>
     
    </nav>
  );
}

export default Navbar;