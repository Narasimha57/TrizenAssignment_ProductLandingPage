import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connection.js";
import productRoutes from "./routes/productRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import cors from "cors";
import sampleData from "./data/sampleData.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to database
connectDB();

// Routes
app.use("/products", productRoutes);
app.use("/search", searchRoutes);


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  sampleData();
});
