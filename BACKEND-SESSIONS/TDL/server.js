import express from "express";
import methodOverride from "method-override";
import { v4 as uuidv4 } from "uuid";
import morgan from "morgan";
import { readFile, writeFile } from "node:fs/promises";
const app = express();

const PORT = 5500;

const DATA_FILE = new URL("./tasks.json", import.meta.url);

async function loadTasks() {
  try {
    const data = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function saveTasks() {
  await writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}

let tasks = await loadTasks();

// middleware

app.use(morgan("dev"));
app.set("view engine", "ejs");
app.use(methodOverride("_method"));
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
  .post(async (req, res) => {
    const title = req.body.title?.trim();
    if (title) {
      tasks.push({ id: uuidv4(), title });
      await saveTasks();
    }

    res.redirect("/");
  });

app
  .route("/:id")
  .delete(async (req, res) => {
    tasks = tasks.filter((task) => task.id !== req.params.id);
    await saveTasks();
    res.redirect("/");
  })
  .put(async (req, res) => {
    const id = req.params.id;

    const title = req.body.title?.trim();

    if (title) {
      tasks = tasks.map((task) => (task.id === id ? { ...task, title } : task));
    }

    await saveTasks();

    res.redirect("/");
  });

app.listen(PORT, () => console.log("Server started on port ", PORT));
