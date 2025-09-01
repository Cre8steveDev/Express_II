/**
 * 1. Express
 * 2. Cors
 * 3. Nodemon
 * 4. dotenv
 */

import express from "express";
import cors from "cors";

// IMport router handlers
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/prodRoutes.js";

// import dot env module and load config
import dotenv from "dotenv";
dotenv.config();

// Create app instance
const app = express();

// Add middle ware to enhance request e.g req.body stuff
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Set up root url
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running." });
});

// IMPLEMENT A ROUTER TO HAND CRUD OPERATIONS ON THE PRODUCTS ROUTES
/**
 * C - Create resources - POST
 * R - Read reource from the server  - GET / POST
 * U - UPdate resource from the server - PUT
 * D - Delete - DELETE
 */
app.use("/products/", productRoutes);

app.use("", (req, res) => {
  res.status(404).json({
    error: true,
    message:
      "Route not found on API. Please read the documentations to see implemented routes.",
  });
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Sever is listening on http://localhost:${process.env.PORT}`);
});
