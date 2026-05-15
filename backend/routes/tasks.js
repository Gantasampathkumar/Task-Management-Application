import express from "express";
import {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
  getStatistics,
} from "../controllers/taskController.js";
import authMiddleware from "../middleware/auth.js";
import {
  validateTask,
  validateTaskUpdate,
  handleValidationErrors,
} from "../middleware/validation.js";

const router = express.Router();

// All routes are protected with auth middleware
router.use(authMiddleware);

// Get tasks and statistics
router.get("/", getTasks);
router.get("/stats", getStatistics);

// Create new task
router.post("/", validateTask, handleValidationErrors, createTask);

// Get, update, delete single task
router.get("/:id", getTask);
router.put("/:id", validateTaskUpdate, handleValidationErrors, updateTask);
router.delete("/:id", deleteTask);

export default router;
