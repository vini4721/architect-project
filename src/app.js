import express from "express";
import userRouter from "./routes/user.routes.js";

const app = express();

// 1. Data lene ke liye (Zaroori hai)
app.use(express.json());

app.use("/api/v1/users", userRouter);

export { app };
