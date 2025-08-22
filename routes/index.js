import userRoutes from "./userRoutes.js";
import express from "express";
const app = express();

app.use("/users", userRoutes);

export default app;
