import Task from "../models/Task.js";

// Get all tasks for a user
export const getTasks = async (req, res) => {
  try {
    const { status, priority, category, search, sortBy } = req.query;
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 9, 1), 50);
    const skip = (page - 1) * limit;
    const userId = req.user.id;

    // Build filter
    let filter = { userId };

    if (status) {
      filter.status = status;
    }

    if (priority) {
      filter.priority = priority;
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    // Build sort
    let sortOption = { createdAt: -1 };
    if (sortBy === "dueDate") {
      sortOption = { dueDate: 1 };
    } else if (sortBy === "priority") {
      sortOption = { priorityWeight: -1, createdAt: -1 };
    } else if (sortBy === "newest") {
      sortOption = { createdAt: -1 };
    }

    let tasks;
    let filteredTotal;

    if (sortBy === "priority") {
      const priorityOrder = { High: 0, Medium: 1, Low: 2 };
      const allTasks = await Task.find(filter).sort({ createdAt: -1 });
      allTasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
      filteredTotal = allTasks.length;
      tasks = allTasks.slice(skip, skip + limit);
    } else {
      [tasks, filteredTotal] = await Promise.all([
        Task.find(filter).sort(sortOption).skip(skip).limit(limit),
        Task.countDocuments(filter),
      ]);
    }

    // Calculate statistics
    const totalTasks = await Task.countDocuments({ userId });
    const completedTasks = await Task.countDocuments({
      userId,
      status: "Completed",
    });
    const pendingTasks = await Task.countDocuments({
      userId,
      status: "Pending",
    });
    const inProgressTasks = await Task.countDocuments({
      userId,
      status: "In Progress",
    });

    res.status(200).json({
      success: true,
      tasks,
      stats: {
        total: totalTasks,
        completed: completedTasks,
        pending: pendingTasks,
        inProgress: inProgressTasks,
      },
      pagination: {
        page,
        limit,
        total: filteredTotal,
        pages: Math.max(Math.ceil(filteredTotal / limit), 1),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, priority, status, dueDate, category } =
      req.body;
    const userId = req.user.id;

    const task = new Task({
      title,
      description,
      priority,
      status,
      dueDate,
      category,
      userId,
    });

    await task.save();

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single task
export const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Check if user owns the task
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.status(200).json({
      success: true,
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update task
export const updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Check if user owns the task
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Update allowed fields
    const { title, description, priority, status, dueDate, category } =
      req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority) task.priority = priority;
    if (status) {
      task.status = status;
      if (status === "Completed") {
        task.completed = true;
      } else {
        task.completed = false;
      }
    }
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (category !== undefined) task.category = category || "General";

    await task.save();

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Check if user owns the task
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get task statistics
export const getStatistics = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalTasks = await Task.countDocuments({ userId });
    const completedTasks = await Task.countDocuments({
      userId,
      status: "Completed",
    });
    const pendingTasks = await Task.countDocuments({
      userId,
      status: "Pending",
    });
    const inProgressTasks = await Task.countDocuments({
      userId,
      status: "In Progress",
    });

    const highPriorityTasks = await Task.countDocuments({
      userId,
      priority: "High",
    });
    const overdueTasks = await Task.countDocuments({
      userId,
      status: { $ne: "Completed" },
      dueDate: { $lt: new Date() },
    });

    const completionPercentage = Math.round(
      (completedTasks / totalTasks) * 100 || 0
    );

    res.status(200).json({
      success: true,
      stats: {
        total: totalTasks,
        completed: completedTasks,
        pending: pendingTasks,
        inProgress: inProgressTasks,
        highPriority: highPriorityTasks,
        overdue: overdueTasks,
        completionPercentage,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
