import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// FIX: this had no `return`, so it gave back undefined and JSON silently
// dropped the token key from the response.
const sign = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const REGISTER = async (req, res) => {
  try {
    const { email, password } = req.body;

    // FIX: check the input before touching the database or hashing anything.
    if (!email || !password) {
      return res.status(400).json({
        data: null,
        status: "failed",
        message: "email and password are both required",
      });
    }

    // The model's minlength only sees the hash, which is always long,
    // so the real length check has to happen here.
    if (password.length < 8) {
      return res.status(400).json({
        data: null,
        status: "failed",
        message: "password must be at least 8 characters long",
      });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({
        data: null,
        status: "failed",
        message: "user already exists",
      });
    }

    // FIX: was `new User.create({...})`. create is an async function, and
    // async functions are not constructors, so `new` on it threw every time.
    const user = await User.create({
      email,
      password: await bcrypt.hash(password, 10),
    });

    return res.status(201).json({
      data: { id: user._id, email: user.email, token: sign(user) },
      status: "success",
      message: "user registered successfully",
    });
  } catch (err) {
    console.error(err);

    // The unique index can still catch a duplicate that slipped past the
    // findOne above, and that is a 409, not a server error.
    if (err.code === 11000) {
      return res.status(409).json({
        data: null,
        status: "failed",
        message: "user already exists",
      });
    }

    // FIX: was sending 400 with err.message for everything. A database
    // failure is not the client's mistake, and the error text stays in the log.
    return res.status(500).json({
      data: null,
      status: "failed",
      message: "could not register the user",
    });
  }
};

export const LOGIN = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        data: null,
        status: "failed",
        message: "email and password are both required",
      });
    }

    const user = await User.findOne({ email });

    // Same message for both cases, so nobody can find out which emails exist.
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        data: null,
        status: "failed",
        message: "invalid email or password",
      });
    }

    // FIX: was 201. Login does not create anything, so it is 200.
    return res.status(200).json({
      data: { id: user._id, email: user.email, token: sign(user) },
      status: "success",
      message: "user logged in successfully",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      data: null,
      status: "failed",
      message: "could not log you in",
    });
  }
};
