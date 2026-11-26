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

// Google OAuth 2.0
router.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

router.get(
  "/auth/google/secrets",
  passport.authenticate("google", {
    successRedirect: "/secrets",
    failureRedirect: "/login",
    failureMessage: true,
  }),
);

export default router;
