import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.split(" ")[1] : null;

    if (!token) {
      return res.status(401).json({
        data: null,
        status: "failed",
        message: "not logged in",
      });
    }

    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(id);

    if (!user) {
      return res.status(401).json({
        data: null,
        status: "failed",
        message: "user not found",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    // FIX: this catch block was empty. jwt.verify throws on a wrong or
    // expired token, so the request got no response and no next(), and the
    // client just kept waiting until it timed out.
    console.error(err);
    return res.status(401).json({
      data: null,
      status: "failed",
      message: "invalid or expired token",
    });
  }
};
