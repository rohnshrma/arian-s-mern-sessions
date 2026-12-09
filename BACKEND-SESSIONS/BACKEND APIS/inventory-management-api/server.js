import { config } from "dotenv";
import express from "express";
import morgan from "morgan";

const app = express();

config();

const PORT = process.env.PORT || 5500;

app.use(morgan("dev"));
app.use(express.json());

app.route("/").get((req, res) => {
    res.send({ message: "Working." });
});

app.listen(PORT, () => console.log("Server started on port : ", PORT));
