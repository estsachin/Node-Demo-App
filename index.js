import dotenv from "dotenv";
import express from "express";
import routes from "./routes/index.js";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
// app.get("/", (_req, res) => res.send("API is up"));
app.use("/", routes);

const port = process.env.PORT || 3004;
app.listen(port, () =>
  console.log(`🚀 Server running on http://localhost:${port}`)
);

// require("dotenv").config();
// const express = require("express");
// const connectDB = require("./config/db");
// const userRoutes = require("./routes/userRoutes");

// const app = express();
// app.use(express.json());

// // Connect to MongoDB
// connectDB();

// // Routes
// app.get("/", (_req, res) => res.send("API is up"));
// app.use("/users", userRoutes);

// const port = process.env.PORT || 3004;
// app.listen(port, () =>
//   console.log(`🚀 Server running on http://localhost:${port}`)
// );

// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");

// const app = express();
// app.use(express.json());

// // 1) Connect to Mongo
// mongoose
//   .connect(process.env.MONGODB_URI, {})
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err.message);
//     process.exit(1);
//   });

// // 2) Define a model
// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//   },
//   { timestamps: true }
// );

// const User = mongoose.model("User", userSchema);

// // 3) Routes
// app.get("/", (_req, res) => res.send("API is up"));

// app.post("/users", async (req, res) => {
//   try {
//     const user = await User.create(req.body); // { name, email }
//     res.status(201).json(user);
//   } catch (e) {
//     res.status(400).json({ error: e.message });
//   }
// });

// app.get("/users", async (_req, res) => {
//   const users = await User.find();
//   res.json(users);
// });

// const port = process.env.PORT || 3004;
// app.listen(port, () =>
//   console.log(`🚀 Server running on http://localhost:${port}`)
// );
