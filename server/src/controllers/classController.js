import VideoClass from "../models/videoClassModel.js";
import StudentProgress from "../models/studentProgressModel.js";

// 🔹 Teacher uploads a video
export const uploadVideo = async (req, res) => {
  try {
    const { title, description, videoUrl, notesUrl } = req.body;
    const teacherId = req.user._id;

    const newClass = await VideoClass.create({
      title,
      description,
      videoUrl,
      notesUrl,
      teacher: teacherId,
    });

    res.status(201).json({ message: "Video uploaded successfully", newClass });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🔹 Fetch all videos for students
export const getAllVideos = async (req, res) => {
  try {
    const videos = await VideoClass.find().populate("teacher", "name email");
    res.status(200).json(videos);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// 🔹 Track student watch progress
export const updateProgress = async (req, res) => {
  try {
    const { videoId, watchPercentage } = req.body;
    const studentId = req.user._id;

    let progress = await StudentProgress.findOne({ student: studentId, video: videoId });

    if (!progress) {
      progress = new StudentProgress({ student: studentId, video: videoId });
    }

    progress.watchPercentage = watchPercentage;
    progress.isCompleted = watchPercentage >= 100;
    progress.unlockedNotes = progress.isCompleted;
    progress.unlockedExam = progress.isCompleted;

    await progress.save();
    res.status(200).json({ message: "Progress updated", progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating progress" });
  }
};
