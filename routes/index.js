import userRoutes from "./userRoutes.js";
import authRoutes from "./authRoutes.js";

import express from "express";
const app = express();

app.use("/users", userRoutes);
app.use("/auth", authRoutes);

export default app;
