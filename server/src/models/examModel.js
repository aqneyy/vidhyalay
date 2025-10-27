import mongoose from "mongoose";

// Embedded question schema - keeps questions inside the exam document.
// This is simpler for read-heavy workflows where questions are tied to a single exam.
const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true },
  // questionType: 'mcq' | 'tf' | 'short'
  questionType: { type: String, enum: ["mcq", "tf", "short"], default: "mcq" },
  // options for mcq/true-false (for short answer, options can be omitted)
  options: { type: [String], default: [] },
  // For mcq/tf store index of correct option. For short answer store the correct text.
  correctOption: { type: Number },
  correctAnswerText: { type: String },
});

const examSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    // Keep field name `videoId` to match existing controllers/routes that use videoId
    videoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VideoClass",
      required: true,
    },
    // creator of the exam (teacher or admin)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Evaluation settings (OMR-based): marks per correct, negative mark per wrong
    marksPerQuestion: { type: Number, default: 1 },
    negativeMark: { type: Number, default: 0 },
    totalMarks: { type: Number },
    duration: { type: Number }, // in minutes
    // embed questions for simplicity
    questions: [questionSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Exam", examSchema);
