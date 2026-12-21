
const mongoose = require("mongoose");
const Task = require("../models/Task");

// CREATE TASK
const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({
        message: "Task title and due date are required"
      });
    }

    if (!String(title).trim()) {
      return res.status(400).json({
        message: "Task title cannot be empty"
      });
    }

    if (Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        message: "Please provide a valid due date"
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      priority,
      dueDate,
      user: req.user.id
    });

    res.status(201).json({
      message: "Task created successfully",
      task
    });

  } catch (error) {
    console.error("Create Task Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: "Unable to create task"
    });
  }
};

// GET ALL TASKS
const getTasks = async (req, res) => {
  try {
    const { status, priority, search } = req.query;

    const filter = {
      user: req.user.id
    };

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    if (search && search.trim()) {
      const safeSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.title = {
        $regex: safeSearch,
        $options: "i"
      };
    }

    const tasks = await Task.find(filter)
      .sort({ dueDate: 1 });

    res.status(200).json({
      count: tasks.length,
      tasks
    });

  } catch (error) {
    console.error("Get Tasks Error:", error);

    res.status(500).json({
      message: "Unable to fetch tasks"
    });
  }
};

// GET SINGLE TASK
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOne({
      _id: id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({ task });

  } catch (error) {
    console.error("Get Task Error:", error);

    res.status(500).json({
      message: "Unable to fetch task"
    });
  }
};

// UPDATE TASK
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const allowedFields = [
      "title",
      "description",
      "status",
      "priority",
      "dueDate"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    if (
      updates.title !== undefined &&
      !String(updates.title).trim()
    ) {
      return res.status(400).json({
        message: "Task title cannot be empty"
      });
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    if (
      updates.dueDate !== undefined &&
      Number.isNaN(Date.parse(updates.dueDate))
    ) {
      return res.status(400).json({
        message: "Please provide a valid due date"
      });
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    console.error("Update Task Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: "Unable to update task"
    });
  }
};

// DELETE TASK
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID"
      });
    }

    const task = await Task.findOneAndDelete({
      _id: id,
      user: req.user.id
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    console.error("Delete Task Error:", error);

    res.status(500).json({
      message: "Unable to delete task"
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
