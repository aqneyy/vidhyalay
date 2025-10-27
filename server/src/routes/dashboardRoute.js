import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import {
  getStudentProgressSummary,
  getTeacherSummary,
  getAdminSummary,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/admin", protect, authorizeRoles("Admin"), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
});

router.get("/teacher", protect, authorizeRoles("Teacher"), (req, res) => {
  res.json({ message: `Welcome Teacher ${req.user.name}` });
});

// Teacher dashboard summary
router.get(
  "/teacher-summary",
  protect,
  authorizeRoles("Teacher"),
  getTeacherSummary
);

// Admin dashboard summary
router.get("/admin-summary", protect, authorizeRoles("Admin"), getAdminSummary);

router.get("/student", protect, authorizeRoles("Student"), (req, res) => {
  res.json({ message: `Welcome Student ${req.user.name}` });
});

// Student progress summary used by student dashboard
router.get(
  "/progress-summary",
  protect,
  authorizeRoles("Student"),
  getStudentProgressSummary
);

router.get("/parent", protect, authorizeRoles("Parent"), (req, res) => {
  res.json({ message: `Welcome Parent ${req.user.name}` });
});

export default router;
