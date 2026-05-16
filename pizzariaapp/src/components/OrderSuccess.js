import React from "react";

function OrderSuccess({ show, onClose }) {
  if (!show) return null;

  const orderId = Math.floor(Math.random() * 100000);

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "rgba(0,0,0,0.6)",
        zIndex: 1100,
      }}
    >
      <div className="bg-white p-5 rounded shadow text-center">
        <h1>🎊</h1>
        <h2>Order Placed Successfully!</h2>
        <p>Your Order ID: #{orderId}</p> <p>Estimated delivery: 30-40 minutes</p>

        <button className="btn btn-dark mt-3" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;