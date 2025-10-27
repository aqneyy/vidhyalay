import Exam from "../models/examModel.js";
import StudentProgress from "../models/studentProgressModel.js";
import ExamAttempt from "../models/examAttemptModel.js";

export const getExamByVideo = async (req, res) => {
  try {
    const { videoId } = req.params;
    const progress = await StudentProgress.findOne({
      student: req.user._id,
      video: videoId,
    });

    if (!progress || !progress.unlockedExam)
      return res.status(403).json({ message: "Exam locked. Complete video first." });

    const exam = await Exam.findOne({ videoId });
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    res.json(exam);
  } catch (err) {
    res.status(500).json({ message: "Error fetching exam" });
  }
};
export const submitExam = async (req, res) => {
  try {
    const { examId, answers } = req.body; // answers: [{questionId, selectedAnswer}]
    const studentId = req.user._id;

    const exam = await Exam.findById(examId);
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    let score = 0;
    const evaluated = exam.questions.map((q) => {
      const submitted = answers.find((a) => a.questionId === q._id.toString());
      const isCorrect = submitted?.selectedAnswer === q.correctAnswer;
      if (isCorrect) score += 1;
      return {
        questionId: q._id,
        selectedAnswer: submitted?.selectedAnswer || "",
        isCorrect,
      };
    });

    const attempt = await ExamAttempt.create({
      student: studentId,
      exam: examId,
      answers: evaluated,
      score,
      totalQuestions: exam.questions.length,
    });

    res.json({
      message: "Exam submitted successfully",
      score,
      totalQuestions: exam.questions.length,
      attemptId: attempt._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error submitting exam" });
  }
};
