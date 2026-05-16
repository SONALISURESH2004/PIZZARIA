import React, { useState } from "react";
import CheckoutModal from "../components/CheckoutModal";

function Cart({
  cart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  appliedCoupon,
  clearCart,
}) {
  const [showCheckout, setShowCheckout] = useState(false);

  // Calculate subtotal
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Coupon discount
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.discount) / 100
    : 0;

  // Delivery fee
  const deliveryFee = subtotal >= 500 ? 0 : 50;

  // Final total
  const grandTotal = subtotal - discount + deliveryFee;

  // Payment confirmation
  const handleConfirmPayment = () => {
    alert("🎉 Payment Successful! Your order has been placed.");
    clearCart();
    setShowCheckout(false);
  };

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">🛒 Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="alert alert-info">
          Your cart is empty.
        </div>
      ) : (
        <>
          {/* Cart Table */}
          <table className="table table-bordered mt-3">
            <thead className="table-dark">
              <tr>
                <th>Pizza</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    {item.description && (
                      <div className="text-muted small">
                        {item.description}
                      </div>
                    )}
                  </td>

                  <td>₹{item.price}</td>

                  <td>{item.quantity}</td>

                  <td>₹{item.price * item.quantity}</td>

                  <td>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => increaseQty(item.id)}
                    >
                      +
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => decreaseQty(item.id)}
                    >
                      -
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Price Summary */}
          <div className="card shadow-sm p-3 mt-4">
            <h4 className="fw-bold mb-3">Order Summary</h4>

            <div className="d-flex justify-content-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            {appliedCoupon && (
              <div className="d-flex justify-content-between text-success">
                <span>
                  Coupon ({appliedCoupon.code})
                </span>
                <span>-₹{discount}</span>
              </div>
            )}

            <div className="d-flex justify-content-between">
              <span>Delivery Fee</span>
              <span>
                {deliveryFee === 0
                  ? "FREE"
                  : `₹${deliveryFee}`}
              </span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          {/* Checkout Button */}
          <div className="text-end mt-4">
            <button
              className="btn btn-dark btn-lg px-4"
              onClick={() => setShowCheckout(true)}
            >
              Proceed to Checkout
            </button>
          </div>

          {/* Checkout Modal */}
          <CheckoutModal
            show={showCheckout}
            onClose={() => setShowCheckout(false)}
            onConfirm={handleConfirmPayment}
            cart={cart}
            appliedCoupon={appliedCoupon}
          />
        </>
      )}
    </div>
  );
}

export default Cart;