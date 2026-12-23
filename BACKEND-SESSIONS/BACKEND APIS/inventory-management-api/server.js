// FIX: loading dotenv this way runs it before every other import is
// evaluated. With `config()` called further down, any file that reads
// process.env at the top of the module would read undefined.
import "dotenv/config";
import express from "express";
import morgan from "morgan";
import connectDB from "./config/db.js";

const app = express();

const PORT = process.env.PORT || 5500;

app.use(morgan("dev"));
app.use(express.json());

app.route("/").get((req, res) => {
    res.send({ message: "Working." });
});

// FIX: connectDB() was called without await, so the server started listening
// straight away and answered requests with no database behind it until the
// connection finally timed out. Connect first, then listen.
const start = async () => {
    await connectDB();
    app.listen(PORT, () => console.log("Server started on port : ", PORT));
};

start();
