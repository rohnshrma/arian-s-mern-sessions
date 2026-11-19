import { config } from "dotenv";
import express from "express";

import authRoutes from "./routes/authRoutes.js";
import secretRoutes from "./routes/secretRoutes.js";
import morgan from "morgan";
import session from "express-session";

import passport from "./config/passport.js";

const app = express();

config();

const PORT = process.env.PORT || 5500;

// console.log(md5("My@pASSword123"));

app.use(morgan("dev"));
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/", authRoutes);
app.use("/", secretRoutes);

app.use((req, res) => res.status(404).send("Page not found"));

app.listen(PORT, () => console.log("Server started on port : ", PORT));
