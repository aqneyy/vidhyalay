import express from "express";
import {
  getExamByVideo,
  submitExam,
} from "../controllers/examAttemptController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/video/:videoId", protect, getExamByVideo); // fetch exam if unlocked
router.post("/submit", protect, submitExam); // submit exam answers

export default router;
