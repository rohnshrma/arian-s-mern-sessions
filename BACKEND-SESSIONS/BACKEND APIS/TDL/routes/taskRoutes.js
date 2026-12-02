import { Router } from "express";
import {
  GET_TASKS,
  ADD_TASK,
  GET_TASK,
  DELETE_TASK,
  UPDATE_TASK,
} from "../controllers/taskControllers.js";
const router = Router();

router.route("/").get(GET_TASKS).post(ADD_TASK);
router.route("/:id").get(GET_TASK).delete(DELETE_TASK).put(UPDATE_TASK);

export default router;
