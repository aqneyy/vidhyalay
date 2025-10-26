import mongoose from "mongoose";

const videoClassSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  videoUrl: { type: String, required: true },
  notesUrl: { type: String }, // PDF notes
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

const VideoClass = mongoose.model("VideoClass", videoClassSchema);
export default VideoClass;
