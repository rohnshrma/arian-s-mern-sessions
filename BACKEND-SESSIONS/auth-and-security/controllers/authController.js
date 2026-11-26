import { findUserByEmail, createUser } from "../models/userModel.js";
import bcrypt from "bcryptjs";

const cleanEmail = (email) => email?.trim().toLowerCase();

export const SHOW_HOME = (req, res) => res.render("home");
export const SHOW_REGISTER = (req, res) => {
  console.log("registered show triggered");
  if (req.isAuthenticated()) return res.redirect("/secrets");

  res.render("register");
};
export const SHOW_LOGIN = (req, res) => {
  if (req.isAuthenticated()) return res.redirect("/secrets");

  const message = req.session.messages || [];
  delete req.session.messages;

  res.render("login", { error: message[message.length - 1] });
};

export const REGISTER = async (req, res, next) => {
  console.log("registered submission triggered");
  try {
    const email = cleanEmail(req.body.email);
    const password = req.body.password;

    console.log(email, password);

    if (!email || !password) {
      return res.status(400).render("register", {
        error: "Email and Password are both required",
      });
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).render("register", {
        error: "This email is already registered. Please Login",
      });
    }
    const hash = await bcrypt.hash(password, 10);

    const user = await createUser(email, hash);

    req.login(user, (err) => {
      if (err) return next(err);
      res.redirect("/secrets");
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Registration Failed! Please try again.");
  }
};

// export const LOGIN = async (req, res) => {
//   try {
//     const email = cleanEmail(req.body.email);
//     const password = req.body.password;

//     const user = await findUserByEmail(email);

//     if (!user) {
//       return res
//         .status(404)
//         .render("register", { error: "No User found with the email" });
//     }

//     const isMatch = bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(401).render("login", { error: "Incorrect password" });
//     }

//     res.render("secrets", { secret: user.secret });
//   } catch (error) {
//     console.error(err);
//     res.status(500).send("Login Failed! Please try again.");
//   }
// };

export const SHOW_SECRETS = (req, res) => res.redirect("/login");
