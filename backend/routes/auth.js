import express from "express";
import {
  register,
  login,
  getProfile,
  logout,
} from "../controllers/authController.js";
import authMiddleware from "../middleware/auth.js";
import {
  validateRegister,
  validateLogin,
  handleValidationErrors,
} from "../middleware/validation.js";

const router = express.Router();

// Register route
router.post(
  "/register",
  validateRegister,
  handleValidationErrors,
  register
);

// Login route
router.post("/login", validateLogin, handleValidationErrors, login);

// Get profile (protected)
router.get("/profile", authMiddleware, getProfile);

// Logout route
router.post("/logout", authMiddleware, logout);

export default router;
