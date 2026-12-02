import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email: { type: String, required: true, minlength: 3 },
        password: { type: String, required: true, minlength: 8 },
    },
    { timestamps: true },
);

const User = mongoose.model("user", userSchema);

export default User;
