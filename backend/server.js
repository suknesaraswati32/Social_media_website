
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

import postRoutes from "./routes/posts.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

// Get current directory in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images and videos
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// Routes
app.use(postRoutes);
app.use(userRoutes);

// Error handling
app.use((err, req, res, next) => {
  const {
    statusCode = 500,
    message = "Something went wrong"
  } = err;

  res.status(statusCode).json({ message });
});

// Connect database and start server
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");

    app.listen(8080, () => {
      console.log("Server is running on port 8080");
    });

  } catch (error) {
    console.error("Database connection error:", error);
  }
};

start();
