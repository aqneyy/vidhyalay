"use client";
import ProtectedRoute from "../../components/ProtectedRoute";
import Sidebar from "../../../components/Sidebar";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function StudentDashboard() {
  const [classesCount, setClassesCount] = useState<number | null>(null);
  const [examsCount, setExamsCount] = useState<number | null>(null);
  const [progressSummary, setProgressSummary] = useState<{ completed: number; total: number } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    // fetch classes
    fetch("http://localhost:5000/api/classes", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setClassesCount(data.length);
        else setClassesCount(0);
      })
      .catch(() => setClassesCount(0));

    // fetch exams
    fetch("http://localhost:5000/api/exams", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setExamsCount(data.length);
        else setExamsCount(0);
      })
      .catch(() => setExamsCount(0));

    // progress summary (aggregate student's StudentProgress)
    fetch("http://localhost:5000/api/dashboard/progress-summary", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((r) => r.json())
      .then((data) => {
        // expected { completed, total }
        if (data && typeof data.completed === "number") setProgressSummary({ completed: data.completed, total: data.total || 0 });
      })
      .catch(() => setProgressSummary(null));
  }, []);

  return (
    <ProtectedRoute allowedRoles={["Student"]}>
      <div className="flex min-h-[70vh]">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/student/videos" className="block">
              <div className="rounded-lg border p-6 shadow hover:shadow-lg transition">
                <h2 className="text-lg font-semibold">Classes</h2>
                <p className="mt-2 text-3xl font-bold text-blue-600">{classesCount ?? "—"}</p>
                <p className="mt-1 text-sm text-gray-600">Available video lessons</p>
              </div>
            </Link>

            <Link href="/student/exam" className="block">
              <div className="rounded-lg border p-6 shadow hover:shadow-lg transition">
                <h2 className="text-lg font-semibold">Exams</h2>
                <p className="mt-2 text-3xl font-bold text-blue-600">{examsCount ?? "—"}</p>
                <p className="mt-1 text-sm text-gray-600">Assigned exams</p>
              </div>
            </Link>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Progress</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">{progressSummary ? `${progressSummary.completed}/${progressSummary.total}` : "—"}</p>
              <p className="mt-1 text-sm text-gray-600">Videos completed</p>
            </div>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Results</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">—</p>
              <p className="mt-1 text-sm text-gray-600">View past exam results</p>
            </div>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Reports</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">—</p>
              <p className="mt-1 text-sm text-gray-600">School reports and analytics</p>
            </div>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Support</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">Contact</p>
              <p className="mt-1 text-sm text-gray-600">Message your teacher or admin</p>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
