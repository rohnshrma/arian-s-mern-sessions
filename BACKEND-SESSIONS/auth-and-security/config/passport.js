import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { findUserByEmail, findUserById } from "../models/userModel.js";

passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, cb) => {
    try {
      const user = await findUserByEmail(email.trim().toLowerCase());

      // validations

      const match = await bcrypt.compare(password, user.password);

      if (!user || !match) {
        return cb(null, false, { message: "wrong email or password" });
      }

      return cb(null, user);
    } catch (err) {
      return cb(err);
    }
  }),
);

passport.serializeUser((user, cb) => {
  cb(null, user.id);
});

passport.deserializeUser(async (id, cb) => {
  try {
    const user = await findUserById(id);
    cb(null, user || false);
  } catch (err) {
    cb(err);
  }
});

export default passport;
