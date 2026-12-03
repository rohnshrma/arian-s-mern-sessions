import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const sign = (user) => {
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const REGISTER = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (await User.findOne({ email })) {
      return res
        .status(409)
        .json({ message: "user already exists", status: "failed", data: null });
    }

    const user = new User.create({
      email,
      password: await bcrypt.hash(password, 10),
    });

    res.status(201).json({
      token: sign(user),
      status: "success",
      message: "user registered successfully",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};

export const LOGIN = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "invalid credentials" });
    }
    res.status(201).json({
      token: sign(user),
      status: "success",
      message: "user logged in successfully",
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message,
    });
  }
};
