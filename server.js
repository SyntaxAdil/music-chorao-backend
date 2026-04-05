import express from "express";
import app from "./src/app.js";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoute from "./src/routes/auth.route.js";
import musicRoute from "./src/routes/music.route.js";
import cookieParser from "cookie-parser";
import authMiddleware from "./src/middleware/auth.middleware.js";
app.use(express.json());
app.use(cors());
app.use(cookieParser());

connectDB();

app.use("/api/auth", authRoute);
app.use("/api/music", authMiddleware.authArtist, musicRoute);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
