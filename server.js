import express from "express";
import connectDB from "./config/db.js";
import postRoutes from "./routes/postRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

connectDB();

const app = express();

// Middleware
app.use(express.json());
// Routes
app.use("/api/posts", postRoutes);
app.use("/api/auth", authRoutes);
// Home Route
app.get("/", (req, res) => {
    res.send("REST API is running...");
});
// Error Handler 
app.use(errorHandler);
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});