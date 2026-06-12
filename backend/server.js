const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const commentRoutes = require("./routes/comments");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/comments", commentRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Comment App Backend is running");
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
