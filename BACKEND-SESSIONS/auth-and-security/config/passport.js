import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import bcrypt from "bcryptjs";
import {
  findUserByEmail,
  findUserById,
  findUserByGoogleId,
  createGoogleUser,
  linkGoogleId,
} from "../models/userModel.js";

passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, cb) => {
    try {
      console.log(email, password);
      const user = await findUserByEmail(email.trim().toLowerCase());
      console.log("user =>", user);
      // validations
      // no user, or a Google-only account (no password set)
      if (!user || !user.password) {
        return cb(null, false, { message: "wrong email or password" });
      }

      const match = await bcrypt.compare(password, user.password);
      console.log("password correct ? =>", match);

      if (!match) {
        return cb(null, false, { message: "wrong email or password" });
      }

      return cb(null, user);
    } catch (err) {
      return cb(err);
    }
  }),
);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // 1. user has signed in with Google before
        const existing = await findUserByGoogleId(profile.id);
        if (existing) return done(null, existing);

        const email = profile.emails?.[0]?.value?.trim().toLowerCase();
        if (!email) {
          return done(null, false, {
            message: "Google account has no email address",
          });
        }

        // 2. user registered with email/password earlier -> link Google to it
        const byEmail = await findUserByEmail(email);
        if (byEmail) {
          const linked = await linkGoogleId(byEmail.id, profile.id);
          return done(null, linked);
        }

        // 3. brand new user
        const user = await createGoogleUser(email, profile.id);
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    },
  ),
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
