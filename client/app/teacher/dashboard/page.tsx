"use client";
import ProtectedRoute from "../../components/ProtectedRoute";
import Sidebar from "../../../components/Sidebar";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function TeacherDashboard() {
  const [classesCount, setClassesCount] = useState<number | null>(null);
  const [examsCount, setExamsCount] = useState<number | null>(null);
  const [attemptsCount, setAttemptsCount] = useState<number | null>(null);
  const [recentAttempts, setRecentAttempts] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/dashboard/teacher-summary", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((r) => r.json())
      .then((data) => {
        setClassesCount(data.myClasses ?? 0);
        setExamsCount(data.myExams ?? 0);
        setAttemptsCount(data.totalAttempts ?? 0);
        setRecentAttempts(data.recentAttempts ?? []);
      })
      .catch((err) => {
        console.error("Failed to load teacher summary:", err);
        setClassesCount(0);
        setExamsCount(0);
        setAttemptsCount(0);
      });
  }, []);

  return (
    <ProtectedRoute allowedRoles={["Teacher"]}>
      <div className="flex min-h-[70vh]">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <Link href="/teacher/videos" className="block">
              <div className="rounded-lg border p-6 shadow hover:shadow-lg transition">
                <h2 className="text-lg font-semibold">My Classes</h2>
                <p className="mt-2 text-3xl font-bold text-blue-600">{classesCount ?? "—"}</p>
                <p className="mt-1 text-sm text-gray-600">Uploaded video lessons</p>
              </div>
            </Link>

            <Link href="/teacher/exams" className="block">
              <div className="rounded-lg border p-6 shadow hover:shadow-lg transition">
                <h2 className="text-lg font-semibold">My Exams</h2>
                <p className="mt-2 text-3xl font-bold text-blue-600">{examsCount ?? "—"}</p>
                <p className="mt-1 text-sm text-gray-600">Exams you created</p>
              </div>
            </Link>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Attempts</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">{attemptsCount ?? "—"}</p>
              <p className="mt-1 text-sm text-gray-600">Total student attempts</p>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-3">Recent Attempts</h2>
            {recentAttempts.length === 0 ? (
              <p className="text-sm text-gray-600">No recent attempts</p>
            ) : (
              <div className="space-y-3">
                {recentAttempts.map((a) => (
                  <div key={a._id} className="rounded border p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{a.student?.name || "Student"} ({a.student?.email})</p>
                        <p className="text-sm text-gray-600">Exam: {a.exam?.title || "—"}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{a.score}</p>
                        <p className="text-sm text-gray-500">{new Date(a.attemptedAt || a.attemptedAt || Date.now()).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
