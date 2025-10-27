import express from "express";
import {
  createExam,
  getAllExams,
  getExamByVideo,
  submitExam, // include only if controller exists
} from "../controllers/examController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js"; // note 'middlewares' folder

const router = express.Router();

// Admin/Teacher routes: create exam, list exams
router.post("/", protect, authorizeRoles("Teacher", "Admin"), createExam);
router.get("/", protect, authorizeRoles("Teacher", "Admin"), getAllExams);

// Student route: get exam for a video (only students)
router.get("/video/:videoId", protect, authorizeRoles("Student"), getExamByVideo);

// Student submission (if you have submitExam controller)
router.post("/submit", protect, authorizeRoles("Student"), submitExam);

export default router;