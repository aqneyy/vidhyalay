"use client";
import { useEffect, useState, useRef } from "react";
import axios from "axios";

export default function StudentVideoPage() {
  const [videos, setVideos] = useState<any[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});

  // video elements and timers per-video
  const videoEls = useRef<Record<string, HTMLVideoElement | null>>({});
  const timers = useRef<Record<string, number>>({});

  useEffect(() => {
    // read token at request time
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/classes", {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      })
      .then((res) => setVideos(res.data))
      .catch((err) => console.error("Failed to load videos:", err));

    // cleanup on unmount: clear any intervals
    return () => {
      Object.values(timers.current).forEach((id) => clearInterval(id));
      timers.current = {};
    };
  }, []);

  const handleWatch = (videoId: string) => {
    const player = videoEls.current[videoId];
    if (!player) return;

    // if a timer already exists for this video, don't create another
    if (timers.current[videoId]) return;

    const sendProgress = async (percentage: number) => {
      try {
        const token = localStorage.getItem("token");
        await axios.post(
          "http://localhost:5000/api/classes/progress",
          { videoId, watchPercentage: percentage },
          { headers: token ? { Authorization: `Bearer ${token}` } : undefined }
        );
      } catch (err) {
        // log but don't throw to keep UI responsive
        console.error("Failed to update progress:", err);
      }
    };

    const intervalId = window.setInterval(() => {
      const duration = player.duration || 0;
      const currentTime = player.currentTime || 0;
      if (!duration || duration === Infinity || isNaN(duration)) return;
      const percentage = Math.min(100, (currentTime / duration) * 100);

      setProgress((prev) => ({ ...prev, [videoId]: percentage }));

      // send progress in the background
      sendProgress(Math.round(percentage));

      if (percentage >= 100) {
        const id = timers.current[videoId];
        if (id) {
          clearInterval(id);
          delete timers.current[videoId];
        }
      }
    }, 5000);

    timers.current[videoId] = intervalId;
  };

  const handlePauseOrEnd = (videoId: string) => {
    const id = timers.current[videoId];
    if (id) {
      clearInterval(id);
      delete timers.current[videoId];
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Video Classes</h1>
      {videos.map((v) => (
        <div key={String(v._id)} className="mb-6 border p-4 rounded-lg shadow">
          <h2 className="font-semibold">{v.title}</h2>
          <p className="text-sm text-gray-600">{v.description}</p>
          <video
            ref={(el) => { videoEls.current[String(v._id)] = el; }}
            controls
            className="w-full my-3 rounded"
            onPlay={() => handleWatch(String(v._id))}
            onPause={() => handlePauseOrEnd(String(v._id))}
            onEnded={() => handlePauseOrEnd(String(v._id))}
          >
            <source src={v.videoUrl} type="video/mp4" />
          </video>

          <p className="text-gray-700">
            Progress: {Math.round(progress[String(v._id)] || 0)}%
          </p>

          {progress[String(v._id)] >= 100 ? (
            <>
              <a
                href={v.notesUrl}
                download
                className="text-blue-600 hover:underline"
              >
                📄 Download Notes
              </a>
              <button className="ml-4 bg-green-500 text-white px-3 py-1 rounded">
                Attempt Exam
              </button>
            </>
          ) : (
            <p className="text-red-500 text-sm">
              ⚠️ Complete watching to unlock notes & exam
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
