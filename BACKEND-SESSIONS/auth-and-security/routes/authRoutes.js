import { Router } from "express";

import {
  SHOW_HOME,
  SHOW_REGISTER,
  SHOW_LOGIN,
  REGISTER,
  //   LOGIN,
  SHOW_SECRETS,
} from "../controllers/authController.js";
import passport from "passport";

const router = Router();

router.get("/", SHOW_HOME);

router.route("/register").get(SHOW_REGISTER).post(REGISTER);
router
  .route("/login")
  .get(SHOW_LOGIN)
  .post(
    passport.authenticate("local", {
      successRedirect: "/secrets",
      failureRedirect: "/login",
      failureMessage: true,
    }),
  );

router.get("/secrets", SHOW_SECRETS);

export default router;
