import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Enable CORS
app.use(cors());

// Dev logging middleware
app.use(morgan('dev'));

// Body parser
app.use(express.json());

// Import routes
import auth from "./routes/auth.js";
import cows from "./routes/cows.js";
import ingredients from "./routes/ingredients.js";
import upload from "./routes/uploads.js";
import feedRoutes from './routes/feed.js';

// Mount routes
app.use("/api/auth", auth);
app.use("/api/cows", cows);
app.use("/api/ingredients", ingredients);
app.use("/api/upload", upload);
app.use("/api/feed", feedRoutes);

app.get("/", (req, res) => {
    res.send("Hello World!");
});

// Error handler
import errorHandler from "./middleware/error.js";
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
});