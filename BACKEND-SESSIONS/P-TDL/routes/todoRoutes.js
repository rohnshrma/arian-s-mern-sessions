// Import Router to create a mini, mountable group of routes
import { Router } from "express";
// Import the controller functions that handle each request
import {
  GET_TASKS,
  UPDATE_TASK,
  REMOVE_TASK,
  ADD_TASK,
} from "../controllers/todoController.js";

// Create a new router instance
const router = Router();

// For "/" (i.e. /todo): GET lists tasks, POST adds a task
router.route("/").get(GET_TASKS).post(ADD_TASK);

// For "/:id" (i.e. /todo/5): DELETE removes a task, PUT updates it; :id is a URL parameter
router.route("/:id").delete(REMOVE_TASK).put(UPDATE_TASK);

// Export the router so server.js can mount it under /todo
export default router;
