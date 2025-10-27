import Exam from "../models/examModel.js";
import StudentProgress from "../models/studentProgressModel.js";
import ExamAttempt from "../models/examAttemptModel.js";

export const getExamByVideo = async (req, res) => {
  try {
    const { videoId } = req.params;

    // Check if student watched full video
    const progress = await StudentProgress.findOne({
      student: req.user._id,
      video: videoId,
    });

    if (!progress || !progress.isCompleted || !progress.unlockedExam) {
      return res.status(403).json({
        message: "You must complete the full video to unlock this exam.",
      });
    }

    const exam = await Exam.findOne({ videoId });
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    res.json(exam);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error loading exam", error });
  }
};

// Controller: getAllExams
// Purpose: return all exams in the system. This endpoint is useful for
// admin/teacher views where you need to list or manage exams. It populates
// the `videoId` field with the video's `title` for easier display.
export const getAllExams = async (req, res) => {
  try {
    // Find all exams and populate the video title for convenience
    const exams = await Exam.find().populate("videoId", "title");
    return res.json(exams);
  } catch (error) {
    console.error("getAllExams error:", error);
    return res.status(500).json({ message: "Error fetching exams", error });
  }
};

// Controller: submitExam
// Purpose: Accept a student's answers for an exam, score them, store the result
// and return the student's score. Expects { examId: String, answers: [Number] }
// where `answers` is an array of option indices corresponding to exam.questions.
export const submitExam = async (req, res) => {
  try {
    const { examId, answers } = req.body;

    if (!examId || !Array.isArray(answers)) {
      return res
        .status(400)
        .json({ message: "examId and answers array are required" });
    }

    // load exam with questions
    const exam = await Exam.findById(examId);
    if (!exam) return res.status(404).json({ message: "Exam not found" });

    const total = exam.questions.length;

    // scoring using evaluation settings
    const marksPerQuestion = exam.marksPerQuestion ?? 1;
    const negativeMark = exam.negativeMark ?? 0;

    let score = 0;

    // Accept two answer formats:
    // 1) Array of values in order (number index or string)
    // 2) Array of objects [{ questionId, selectedAnswer }]
    const answersMap = new Map();
    if (Array.isArray(answers) && answers.length > 0) {
      if (
        typeof answers[0] === "object" &&
        answers[0] !== null &&
        "questionId" in answers[0]
      ) {
        for (const a of answers)
          answersMap.set(String(a.questionId), a.selectedAnswer);
      } else {
        // positional answers: map by index
        for (let i = 0; i < answers.length; i++)
          answersMap.set(String(i), answers[i]);
      }
    }

    for (let i = 0; i < total; i++) {
      const q = exam.questions[i];
      const keyById = String(q._id);
      const keyByIndex = String(i);
      const givenRaw = answersMap.has(keyById)
        ? answersMap.get(keyById)
        : answersMap.get(keyByIndex);

      if (q.questionType === "mcq" || q.questionType === "tf") {
        // normalize given to an index
        let givenIndex = undefined;
        if (typeof givenRaw === "number") givenIndex = givenRaw;
        else if (typeof givenRaw === "string") {
          // value might be option text — find its index
          givenIndex = q.options.indexOf(givenRaw);
        }
        const correctIndex = q.correctOption;
        if (typeof correctIndex === "number" && givenIndex === correctIndex) {
          score += marksPerQuestion;
        } else {
          score -= negativeMark;
        }
      } else if (q.questionType === "short") {
        const givenText =
          typeof givenRaw === "string" ? givenRaw.trim().toLowerCase() : "";
        const correctText = (q.correctAnswerText || "").trim().toLowerCase();
        if (correctText && givenText && givenText === correctText) {
          score += marksPerQuestion;
        }
      }
    }

    // clamp score to min 0
    if (score < 0) score = 0;

    // Build detailed evaluated answers for storage in ExamAttempt
    const evaluatedAnswers = [];
    for (let i = 0; i < total; i++) {
      const q = exam.questions[i];
      const keyById = String(q._id);
      const keyByIndex = String(i);
      const givenRaw = answersMap.has(keyById)
        ? answersMap.get(keyById)
        : answersMap.get(keyByIndex);

      let selectedAnswer = "";
      let isCorrect = false;

      if (q.questionType === "mcq" || q.questionType === "tf") {
        let givenIndex = undefined;
        if (typeof givenRaw === "number") givenIndex = givenRaw;
        else if (typeof givenRaw === "string")
          givenIndex = q.options.indexOf(givenRaw);

        const correctIndex = q.correctOption;
        if (typeof givenIndex === "number") selectedAnswer = String(givenIndex);
        else if (typeof givenRaw === "string") selectedAnswer = givenRaw;

        if (typeof correctIndex === "number" && givenIndex === correctIndex)
          isCorrect = true;
      } else if (q.questionType === "short") {
        const givenText = typeof givenRaw === "string" ? givenRaw.trim() : "";
        selectedAnswer = givenText;
        const correctText = (q.correctAnswerText || "").trim();
        if (
          correctText &&
          givenText &&
          givenText.toLowerCase() === correctText.toLowerCase()
        ) {
          isCorrect = true;
        }
      }

      evaluatedAnswers.push({
        questionId: q._id,
        selectedAnswer,
        isCorrect,
      });
    }

    // store attempt using ExamAttempt model
    const attempt = await ExamAttempt.create({
      student: req.user._id,
      exam: exam._id,
      answers: evaluatedAnswers,
      score,
      totalQuestions: total,
    });

    // Optionally update StudentProgress to reflect exam submission (keeps unlockedExam true)
    await StudentProgress.findOneAndUpdate(
      { student: req.user._id, video: exam.videoId },
      { $set: { unlockedExam: true } },
      { upsert: false }
    );

    return res.json({ message: "Exam submitted", score, total, attempt });
  } catch (error) {
    console.error("submitExam error:", error);
    return res.status(500).json({ message: "Error submitting exam", error });
  }
};

// Controller: createExam
// Purpose: create a new exam associated with a specific video.
// Expected request body shape:
// {
//   videoId: String,            // id of the video this exam belongs to
//   title: String,              // exam title
//   description: String,        // optional description
//   questions: [                // array of question objects
//     {
//       questionText: String,
//       options: [String],      // possible answers
//       correctAnswer: String   // the correct option (should match one of options)
//     }
//   ]
// }
// Authentication: expects `req.user` to be populated (createdBy is set to req.user._id)
export const createExam = async (req, res) => {
  try {
    // pull fields from request body
    const { videoId, title, description, questions } = req.body;

    // basic validation: require videoId, title and questions
    if (
      !videoId ||
      !title ||
      !Array.isArray(questions) ||
      questions.length === 0
    ) {
      return res
        .status(400)
        .json({ message: "videoId, title and questions are required" });
    }

    // create a new Exam document
    const exam = new Exam({
      videoId,
      title,
      description,
      questions, // expects array as described above
      createdBy: req.user && req.user._id, // attach creator if available
    });

    // save to database
    await exam.save();

    // respond with created exam
    return res.status(201).json({ message: "Exam created successfully", exam });
  } catch (error) {
    console.error("createExam error:", error);
    return res.status(500).json({ message: "Error creating exam", error });
  }
};
