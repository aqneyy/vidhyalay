import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/admin", protect, authorizeRoles("Admin"), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
});

router.get("/teacher", protect, authorizeRoles("Teacher"), (req, res) => {
  res.json({ message: `Welcome Teacher ${req.user.name}` });
});

router.get("/student", protect, authorizeRoles("Student"), (req, res) => {
  res.json({ message: `Welcome Student ${req.user.name}` });
});

router.get("/parent", protect, authorizeRoles("Parent"), (req, res) => {
  res.json({ message: `Welcome Parent ${req.user.name}` });
});

export default router;
