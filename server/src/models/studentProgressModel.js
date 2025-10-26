import mongoose from "mongoose";

const studentProgressSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  video: { type: mongoose.Schema.Types.ObjectId, ref: "VideoClass", required: true },
  watchPercentage: { type: Number, default: 0 }, // 0 to 100
  isCompleted: { type: Boolean, default: false },
  unlockedNotes: { type: Boolean, default: false },
  unlockedExam: { type: Boolean, default: false },
});

const StudentProgress = mongoose.model("StudentProgress", studentProgressSchema);
export default StudentProgress;
