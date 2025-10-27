"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ExamAttemptPage() {
  // For client components in the App Router, use the next/navigation hook
  // to read dynamic route parameters. `params` passed as a prop in the
  // app directory is a Promise and must not be accessed directly in a
  // client component — useParams() unwraps it correctly on the client.
  const params = useParams();
  const videoId = params?.videoId;
  const [exam, setExam] = useState<any>(null);
  const [answers, setAnswers] = useState<{[key:string]: string}>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const fetchExam = async () => {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/examAttempts/video/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data._id) setExam(data);
      else alert(data.message);
    };
    fetchExam();
  }, [videoId]);

  const handleSubmit = async () => {
    const token = localStorage.getItem("token");
    const formatted = Object.entries(answers).map(([questionId, selectedAnswer]) => ({
      questionId,
      selectedAnswer,
    }));

    const res = await fetch("http://localhost:5000/api/examAttempts/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ examId: exam._id, answers: formatted }),
    });

    const data = await res.json();
    if (data.score !== undefined) {
      setScore(data.score);
      setSubmitted(true);
    } else alert(data.message);
  };

  if (!exam) return <p>Loading...</p>;
  if (submitted)
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold">Your Score</h1>
        <p className="text-lg mt-2">
          {score}/{exam.questions.length}
        </p>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">{exam.title}</h1>

      {exam.questions.map((q: any, idx: number) => (
        <div key={q._id} className="border p-4 rounded-lg">
          <p className="font-semibold mb-2">
            {idx + 1}. {q.questionText}
          </p>
          {q.options.map((opt: string) => (
            <label key={opt} className="block">
              <input
                type="radio"
                name={q._id}
                value={opt}
                onChange={() => setAnswers({ ...answers, [q._id]: opt })}
                className="mr-2"
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Exam
      </button>
    </div>
  );
}
