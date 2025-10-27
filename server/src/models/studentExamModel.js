import mongoose from "mongoose";

const studentExamSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  exam: { type: mongoose.Schema.Types.ObjectId, ref: "Exam", required: true },
  // store answers as flexible objects so we can keep ids/values
  answers: { type: [mongoose.Schema.Types.Mixed], default: [] },
  score: Number,
  total: Number,
  completedAt: { type: Date, default: Date.now },
});

export default mongoose.model("StudentExam", studentExamSchema);
