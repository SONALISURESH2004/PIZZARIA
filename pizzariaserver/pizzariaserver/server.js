const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const pizzaRoutes = require("./routes/pizzaRoutes");
const ingredientRoutes = require("./routes/ingredientRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/pizzas", pizzaRoutes);
app.use("/api/ingredients", ingredientRoutes);
app.use("/api/cart", cartRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Pizzaria API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});