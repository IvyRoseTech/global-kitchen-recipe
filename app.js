require("dotenv").config();

const express = require("express");
const connectDB = require("./src/config/db");
const recipeRoutes = require("./src/routes/recipe.routes");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────
app.use(express.json());

// ─── Routes ──────────────────────────────────────────
app.use("/api/recipes", recipeRoutes);

// ─── Health Check ────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "🍽️ The Global Kitchen API is running!" });
});

// ─── Handle Unknown Routes ───────────────────────────
app.all(/.*/, (req, res) => {
  res.status(404).json({
    status: "fail",
    message: `Route ${req.originalUrl} not found`,
  });
});

// ─── Global Error Handler ─────────────────────────────
// Must be last — after all routes
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();