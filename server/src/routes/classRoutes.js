import express from "express";
import {
  uploadVideo,
  getAllVideos,
  updateProgress,
} from "../controllers/classController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Teacher uploads video
router.post("/upload", protect, authorizeRoles("Teacher"), uploadVideo);

// Students get videos
router.get(
  "/",
  protect,
  authorizeRoles("Student", "Teacher", "Admin"),
  getAllVideos
);

// Update watch progress
router.post("/progress", protect, authorizeRoles("Student"), updateProgress);

export default router;
