
import dns from "node:dns";

// Node.js DNS configuration
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import patientRoutes from "./routes/patients.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigin =
  process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({
  origin: allowedOrigin === "*"
    ? "*"
    : allowedOrigin.split(",").map(v => v.trim()),
  methods: ["GET", "POST", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// API health
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Hospital API is running"
  });
});

// Database health
app.get("/api/db-status", (req, res) => {
  const readyState = mongoose.connection.readyState;

  res.status(readyState === 1 ? 200 : 503).json({
    database: readyState === 1 ? "Connected" : "Disconnected",
    readyState
  });
});

// Patient APIs
app.use("/api/patients", patientRoutes);

// Start server
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Database startup failed:", error.message);
    process.exit(1);
  }
}

startServer();