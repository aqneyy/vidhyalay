import VideoClass from "../models/videoClassModel.js";
import Exam from "../models/examModel.js";
import ExamAttempt from "../models/examAttemptModel.js";
import StudentProgress from "../models/studentProgressModel.js";
import User from "../models/userModel.js";
import Role from "../models/roleModel.js";

// Student progress summary: completed / total classes
export const getStudentProgressSummary = async (req, res) => {
  try {
    const studentId = req.user._id;
    const completed = await StudentProgress.countDocuments({
      student: studentId,
      isCompleted: true,
    });
    const total = await VideoClass.countDocuments();
    return res.json({ completed, total });
  } catch (err) {
    console.error("getStudentProgressSummary error:", err);
    return res
      .status(500)
      .json({ message: "Error computing progress summary" });
  }
};

// Teacher summary: my classes, my exams, total attempts on my exams, recent attempts
export const getTeacherSummary = async (req, res) => {
  try {
    const teacherId = req.user._id;
    const myClasses = await VideoClass.countDocuments({ teacher: teacherId });
    const myExamsDocs = await Exam.find({ createdBy: teacherId }).select(
      "_id title"
    );
    const myExamIds = myExamsDocs.map((e) => e._id);
    const myExams = myExamsDocs.length;
    const totalAttempts = await ExamAttempt.countDocuments({
      exam: { $in: myExamIds },
    });
    const recentAttempts = await ExamAttempt.find({ exam: { $in: myExamIds } })
      .sort({ attemptedAt: -1 })
      .limit(5)
      .populate("student", "name email")
      .populate("exam", "title");

    return res.json({ myClasses, myExams, totalAttempts, recentAttempts });
  } catch (err) {
    console.error("getTeacherSummary error:", err);
    return res.status(500).json({ message: "Error computing teacher summary" });
  }
};

// Admin summary: counts for users by role, classes, exams, attempts, recent users
export const getAdminSummary = async (req, res) => {
  try {
    const totalClasses = await VideoClass.countDocuments();
    const totalExams = await Exam.countDocuments();
    const totalAttempts = await ExamAttempt.countDocuments();

    const roles = await Role.find().select("name");
    const usersByRole = {};
    for (const r of roles) {
      const count = await User.countDocuments({ role: r._id });
      usersByRole[r.name] = count;
    }

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .select("name email role createdAt")
      .populate("role", "name");

    return res.json({
      totalClasses,
      totalExams,
      totalAttempts,
      usersByRole,
      recentUsers,
    });
  } catch (err) {
    console.error("getAdminSummary error:", err);
    return res.status(500).json({ message: "Error computing admin summary" });
  }
};
