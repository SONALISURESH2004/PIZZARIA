const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

//
// 3. POST /api/cart
// Add item to cart
//
router.post("/", async (req, res) => {
  try {
    const cartItem = new Cart(req.body);
    const savedItem = await cartItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//
// 6. GET /api/cart
// Fetch all cart items
//
router.get("/", async (req, res) => {
  try {
    const items = await Cart.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//
// 4. PUT /api/cart/:id
// Update quantity
//
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity: req.body.quantity },
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//
// 5. DELETE /api/cart/:id
// Delete cart item
//
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;