import express from "express";
import userRouter from "./src/routes/AuthRoutes.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
import cors from "cors";
import { notFound } from "./src/middlewares/notFound.js";

const app = express();

// enable cors option
const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API info endpoint
app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is running",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      users: "/api/users",
    },
  });
});

app.use("/api/users", userRouter);

app.use(notFound);

app.use(errorHandler);

export default app;
