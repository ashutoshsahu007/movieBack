import express from "express";
import cors from "cors";
import connectDB from "./config/database.js";

import movieRoutes from "./routes/movie.js";
import { PORT } from "./config/env.js";
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/movies", movieRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
