import { Router } from "express";
import {
    GET_USERS,
    ADD_USER,
    GET_USER,
    DELETE_USER,
    UPDATE_USER,
} from "../controllers/USERControllers.js";
const router = Router();

router.route("/").get(GET_USERS).post(ADD_USER);
router.route("/:id").get(GET_USER).delete(DELETE_USER).put(UPDATE_USER);

export default router;
