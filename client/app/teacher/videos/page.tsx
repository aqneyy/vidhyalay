"use client";
import { useState, type FormEvent } from "react";
import axios from "axios";

export default function UploadVideoPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [notesUrl, setNotesUrl] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      alert("You must be logged in to upload a video.");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/classes/upload",
        { title, description, videoUrl, notesUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res?.status === 201 || res?.status === 200) {
        alert("Video uploaded successfully!");
        // clear form
        setTitle("");
        setDescription("");
        setVideoUrl("");
        setNotesUrl("");
      } else {
        alert("Upload finished with status: " + res.status);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      alert("Upload failed: " + msg);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Upload Video Class</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="text"
          placeholder="Video URL (YouTube or direct)"
          className="w-full p-2 border rounded"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        <input
          type="text"
          placeholder="Notes PDF URL"
          className="w-full p-2 border rounded"
          value={notesUrl}
          onChange={(e) => setNotesUrl(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Upload
        </button>
      </form>
    </div>
  );
}
