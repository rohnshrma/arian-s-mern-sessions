import { Router } from "express";
import { ensureAuth } from "../middleware/auth.js";

import {
  SHOW_SECRETS,
  SHOW_SUBMIT,
  SUBMIT_SECRET,
} from "../controllers/secretsController.js";

const router = Router();
router.get("/secrets", ensureAuth, SHOW_SECRETS);
router
  .route("/submit")
  .get(ensureAuth, SHOW_SUBMIT)
  .post(ensureAuth, SUBMIT_SECRET);

export default router;
