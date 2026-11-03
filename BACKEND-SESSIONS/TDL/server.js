import express from "express";
import { v4 as uuidv4 } from "uuid";
const app = express();

const PORT = 5500;

const tasks = [];

// middleware

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// routes

app
  .route("/")
  .get((req, res) => {
    res.render("Home", {
      title: "To Do List",
      tasks,
    });
  })
  .post((req, res) => {
    tasks.push({ ...req.body, id: uuidv4() });
    res.redirect("/");
  });

app
  .route("/:id")
  .delete((req, res) => {})
  .put((req, res) => {});

app.listen(PORT, () => console.log("Server started on port ", PORT));
