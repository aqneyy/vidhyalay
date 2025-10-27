"use client";
import { useState } from "react";

export default function CreateExamPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoId, setVideoId] = useState("");
  const [questions, setQuestions] = useState([
    { questionText: "", options: ["", "", "", ""], correctAnswer: "" },
  ]);

  const addQuestion = () =>
    setQuestions([...questions, { questionText: "", options: ["", "", "", ""], correctAnswer: "" }]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch("/api/exams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, videoId, questions }),
    });
    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create Exam</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Exam title"
          className="w-full border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Video ID"
          className="w-full border p-2 rounded"
          value={videoId}
          onChange={(e) => setVideoId(e.target.value)}
        />

        {questions.map((q, i) => (
          <div key={i} className="border p-3 rounded space-y-2">
            <input
              type="text"
              placeholder={`Question ${i + 1}`}
              className="w-full border p-2 rounded"
              value={q.questionText}
              onChange={(e) => {
                const updated = [...questions];
                updated[i].questionText = e.target.value;
                setQuestions(updated);
              }}
            />
            {q.options.map((opt, j) => (
              <input
                key={j}
                type="text"
                placeholder={`Option ${j + 1}`}
                className="w-full border p-2 rounded"
                value={opt}
                onChange={(e) => {
                  const updated = [...questions];
                  updated[i].options[j] = e.target.value;
                  setQuestions(updated);
                }}
              />
            ))}
            <input
              type="text"
              placeholder="Correct answer"
              className="w-full border p-2 rounded"
              value={q.correctAnswer}
              onChange={(e) => {
                const updated = [...questions];
                updated[i].correctAnswer = e.target.value;
                setQuestions(updated);
              }}
            />
          </div>
        ))}

        <button type="button" onClick={addQuestion} className="bg-blue-500 text-white px-3 py-1 rounded">
          + Add Question
        </button>

        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          Save Exam
        </button>
      </form>
    </div>
  );
}
