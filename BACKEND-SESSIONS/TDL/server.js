import express from "express";
import methodOverride from "method-override";
import { v4 as uuidv4 } from "uuid";
import morgan from "morgan";
import { readFile, writeFile } from "fs/promises";
const app = express();

const PORT = 5500;

const file = `./tasks.json`;
let data = await readFile(file, "utf8");
let tasks = JSON.parse(data);

// middleware

app.use(morgan("dev"));
app.set("view engine", "ejs");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

// routes

app.route("/")
    .get((req, res) => {
        res.render("Home", {
            title: "To Do List",
            tasks,
        });
    })
    .post((req, res) => {
        tasks.push({ ...req.body, id: uuidv4() });
        writeFile(file, JSON.stringify(tasks), `utf8`);
        res.redirect("/");
    });

app.route("/:id")
    .delete((req, res) => {
        tasks = tasks.filter((task) => task.id !== req.params.id);

        writeFile(file, JSON.stringify(tasks), `utf8`);
        res.redirect("/");
    })
    .put((req, res) => {
        const id = req.params.id;
        const data = req.body.title;

        tasks = tasks.map((task) =>
            task.id === id ? { ...task, title: data } : task,
        );

        writeFile(file, JSON.stringify(tasks), `utf8`);
        res.redirect("/");
    });

app.listen(PORT, () => console.log("Server started on port ", PORT));
