import { config } from "dotenv";
import express from "express";
import morgan from "morgan";
import connectDB from "./config/db.js";

const app = express();
config();
connectDB();

const PORT = process.env.PORT || 5500;

app.use(morgan("dev"));
app.use(express.json());

app.route("/").get((req, res) => {
    res.send({ message: "Working." });
});

app.listen(PORT, () => console.log("Server started on port : ", PORT));
