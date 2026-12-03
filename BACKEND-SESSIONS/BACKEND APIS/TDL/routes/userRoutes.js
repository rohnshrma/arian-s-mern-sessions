import { Router } from "express";
import { REGISTER, LOGIN } from "../controllers/userControllers.js";
const router = Router();

router.route("/register").post(REGISTER);
router.route("/login").post(LOGIN);

export default router;
