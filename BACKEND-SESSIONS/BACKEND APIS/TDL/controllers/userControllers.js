import User from "../models/user.js";

export const GET_USERS = async (req, res) => {
    try {
        const users = await User.find({});
        return res.status(200).json({
            data: users,
            status: "success",
            message: "Users fetched successfully",
        });
    } catch (err) {
        console.log(err);
        return res.status(400).json({ error: err });
    }
};

export const ADD_USER = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || email.trim().length === 0) {
            return res.status(400).json({
                status: "failed",
                message: "Email is required",
                data: null,
            });
        }

        const user = await User.create({
            email,
            password,
        });

        return res.status(201).json({
            data: user,
            status: "success",
            message: "user added successfully",
        });
    } catch (err) {
        console.log(err);
        return res.status(400).json({ error: err });
    }
};

export const GET_USER = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                data: null,
                message: "user not found",
                status: "failed",
            });
        }

        return res.status(200).json({
            data: user,
            status: "success",
            message: "user fetched successfully",
        });
    } catch (err) {
        console.log(err);
        return res.status(400).json({ error: err });
    }
};

export const DELETE_USER = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                data: null,
                message: "user not found",
                status: "failed",
            });
        }

        await User.findByIdAndDelete(id);

        return res.status(200).json({
            status: "success",
            message: "user deleted successfully",
        });
    } catch (err) {
        console.log(err);
        return res.status(400).json({ error: err });
    }
};

export const UPDATE_USER = async (req, res) => {
    try {
        const { id } = req.params;
        const { email, password } = req.body;
        if (!email || email.trim().length === 0) {
            return res.status(400).json({
                status: "failed",
                message: "Email is required",
                data: null,
            });
        }

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                data: null,
                message: "user not found",
                status: "failed",
            });
        }

        user.email = email;
        user.password = password || user.password;
        await user.save();

        return res.status(200).json({
            status: "success",
            message: "user updated successfully",
            data: user,
        });
    } catch (err) {
        console.log(err);
        return res.status(400).json({ error: err });
    }
};
