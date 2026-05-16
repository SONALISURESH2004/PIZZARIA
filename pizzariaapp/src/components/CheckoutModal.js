import React from "react";

function CheckoutModal({
  show,
  onClose,
  onConfirm,
  cart,
  appliedCoupon,
}) {
  // Hide modal if show is false
  if (!show) return null;

  // Calculate subtotal
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Calculate discount
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.discount) / 100
    : 0;

  // Delivery charge (free above ₹500)
  const deliveryFee = subtotal >= 500 ? 0 : 50;

  // Final amount
  const finalTotal = subtotal - discount + deliveryFee;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        zIndex: 1050,
      }}
    >
      <div
        className="bg-white p-4 rounded shadow-lg"
        style={{
          width: "500px",
          maxWidth: "95%",
          borderRadius: "20px",
        }}
      >
        {/* Header */}
        <h2 className="text-center fw-bold mb-3">
          🎉 Checkout Summary
        </h2>

        {/* Cart Items */}
        <div className="mb-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between mb-2"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <hr />

        {/* Totals */}
        <div className="mb-2 d-flex justify-content-between">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        {appliedCoupon && (
          <>
            <div className="mb-2 d-flex justify-content-between text-success">
              <span>Coupon ({appliedCoupon.code})</span>
              <span>-₹{discount}</span>
            </div>

            <div className="alert alert-success py-2 text-center">
              🎁 {appliedCoupon.discount}% discount applied successfully!
            </div>
          </>
        )}

        <div className="mb-2 d-flex justify-content-between">
          <span>Delivery Fee</span>
          <span>
            {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
          </span>
        </div>

        <hr />

        <div className="d-flex justify-content-between fw-bold fs-5">
          <span>Final Total</span>
          <span>₹{finalTotal}</span>
        </div>

        {/* Buttons */}
        <div className="d-flex justify-content-between mt-4">
          <button
            className="btn btn-outline-secondary px-4"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="btn btn-success px-4"
            onClick={onConfirm}
          >
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;