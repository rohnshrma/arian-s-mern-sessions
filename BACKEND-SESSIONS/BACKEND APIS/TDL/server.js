import express from "express";
import { config } from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
const app = express();
config();

connectDB();

const PORT = process.env.PORT || 5500;

// middlewares
app.use(morgan("dev"));
app.use(express.json());

// routes
app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => console.log("Server started on port :", PORT));
