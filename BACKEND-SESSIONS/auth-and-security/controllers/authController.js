import { findUserByEmail, createUser } from "../models/userModel";

const cleanEmail = (email) => email?.trim().toLowerCase();

export const SHOW_HOME = (req, res) => res.render("home");
export const SHOW_REGISTER = (req, res) => res.render("register");
export const SHOW_LOGIN = (req, res) => res.render("login");

export const REGISTER = async (req, res) => {
    try {
        const email = cleanEmail(req.body.email);
        const password = req.body.password;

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

        const user = await createUser(email, password);

        res.render("secrets", { secret: user.secret });
    } catch (err) {
        console.error(err);
        res.status(500).send("Registration Failed! Please try again.");
    }
};

export const LOGIN = async (req, res) => {
    try {
        const email = cleanEmail(req.body.email);
        const password = req.body.password;
        const emailLookup = await findUserByEmail(email);

        if (!emailLookup) {
            return res
                .status(1)
                .render("login", { error: "User not found. Please log in." });
        }

        if (emailLookup.password !== password) {
            return res.status(1).render("login", {
                error: "Incorrect password. Please try again.",
            });
        }

        res.render("secrets", { secret: user.secret });
    } catch (error) {
        console.error(err);
        res.status(500).send("Registration Failed! Please try again.");
    }
};
