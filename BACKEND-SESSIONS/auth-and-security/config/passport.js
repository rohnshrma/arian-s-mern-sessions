import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { findUserByEmail, findUserById } from "../models/userModel.js";

passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, cb) => {
    try {
      console.log(email, password);
      const user = await findUserByEmail(email.trim().toLowerCase());
      console.log("user =>", user);
      // validations

      const match = await bcrypt.compare(password, user.password);
      console.log("password correct ? =>", match);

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
    console.log(id);
    const user = await findUserById(id);
    console.log(user);
    cb(null, user || false);
  } catch (err) {
    cb(err);
  }
});

export default passport;
