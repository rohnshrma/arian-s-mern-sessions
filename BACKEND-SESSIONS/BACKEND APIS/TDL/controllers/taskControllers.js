import Task from "../models/task.js";

export const GET_TASKS = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    return res.status(200).json({
      data: tasks,
      status: "success",
      message: "Tasks fetched successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ error: err });
  }
};

export const ADD_TASK = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || title.trim().length === 0) {
      return res
        .status(400)
        .json({ status: "failed", message: "Title is required", data: null });
    }

    const task = await Task.create({
      title,
      user: req.user._id,
    });

    // const newTask = new Task({
    //   title,
    // });

    // await newTask;

    return res.status(201).json({
      data: task,
      status: "success",
      message: "task added successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ error: err });
  }
};

export const GET_TASK = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByOne({ _id: id, user: req.user._id });
    if (!task) {
      return res.status(404).json({
        data: null,
        message: "task not found",
        status: "failed",
      });
    }

    return res.status(200).json({
      data: task,
      status: "success",
      message: "task fetched successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ error: err });
  }
};

export const DELETE_TASK = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOne({ _id: id, user: req.user._id });
    if (!task) {
      return res.status(404).json({
        data: null,
        message: "task not found",
        status: "failed",
      });
    }

    await Task.findByIdAndDelete({ _id: id, user: req.user._id });

    return res.status(200).json({
      status: "success",
      message: "task deleted successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ error: err });
  }
};

export const UPDATE_TASK = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;
    if (!title || title.trim().length === 0) {
      return res
        .status(400)
        .json({ status: "failed", message: "Title is required", data: null });
    }

    const task = await Task.findOne({ _id: id, user: req.user._id });
    if (!task) {
      return res.status(404).json({
        data: null,
        message: "task not found",
        status: "failed",
      });
    }

    task.title = title;
    task.status = status || task.status;
    await task.save();

    return res.status(200).json({
      status: "success",
      message: "task updated successfully",
      data: task,
    });
  } catch (err) {
    console.log(err);
    return res.status(400).json({ error: err });
  }
};
