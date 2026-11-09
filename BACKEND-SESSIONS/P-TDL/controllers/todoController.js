// Import the model functions that talk to the database
import {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../models/todoModels.js";

// Show all tasks by rendering views/index.ejs
export const GET_TASKS = async (req, res) => {
  try {
    // Fetch every todo from the database
    const todos = await getAllTodos();
    // Render the page with a title and the todos array
    res.render("index", { title: "To Do List", todos });
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to load tasks");
  }
};

// Create a new task from the submitted form
export const ADD_TASK = async (req, res) => {
  try {
    // Read the title from the form body and trim whitespace
    const title = req.body.title?.trim();
    // Only insert if the title isn't empty
    if (title) await createTodo(title);
    // Go back to the list (Post/Redirect/Get)
    res.redirect("/todo");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to add task");
  }
};

// Delete the task whose id is in the URL (/todo/:id)
export const REMOVE_TASK = async (req, res) => {
  try {
    await deleteTodo(req.params.id);
    res.redirect("/todo");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to delete task");
  }
};

// Update the title of the task whose id is in the URL
export const UPDATE_TASK = async (req, res) => {
  try {
    const title = req.body.title?.trim();
    // Only update if the new title isn't empty
    if (title) await updateTodo(req.params.id, title);
    res.redirect("/todo");
  } catch (err) {
    console.error(err);
    res.status(500).send("Failed to update task");
  }
};
