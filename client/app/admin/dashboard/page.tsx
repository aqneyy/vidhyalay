"use client";
import ProtectedRoute from "../../components/ProtectedRoute";
import Sidebar from "../../../components/Sidebar";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [summary, setSummary] = useState<any | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:5000/api/dashboard/admin-summary", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    })
      .then((r) => r.json())
      .then((data) => setSummary(data))
      .catch((err) => {
        console.error("Failed to load admin summary:", err);
        setSummary(null);
      });
  }, []);

  return (
    <ProtectedRoute allowedRoles={["Admin"]}>
      <div className="flex min-h-[70vh]">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Total Classes</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">{summary?.totalClasses ?? "—"}</p>
            </div>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Total Exams</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">{summary?.totalExams ?? "—"}</p>
            </div>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Total Attempts</h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">{summary?.totalAttempts ?? "—"}</p>
            </div>

            <div className="rounded-lg border p-6 shadow">
              <h2 className="text-lg font-semibold">Users</h2>
              <div className="mt-2 text-sm text-gray-700">
                {summary?.usersByRole
                  ? Object.entries(summary.usersByRole as Record<string, number>).map(([role, count]: [string, number]) => (
                      <div key={role} className="flex items-center justify-between">
                        <span>{role}</span>
                        <span className="font-medium">{count}</span>
                      </div>
                    ))
                  : "—"}
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-xl font-semibold mb-3">Recent Users</h2>
            {summary?.recentUsers?.length ? (
              <div className="space-y-3">
                {summary.recentUsers.map((u: any) => (
                  <div key={u._id} className="rounded border p-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium">{u.name}</div>
                      <div className="text-sm text-gray-600">{u.email}</div>
                    </div>
                    <div className="text-sm text-gray-500">{u.role?.name}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-600">No recent users</p>
            )}
          </section>
        </main>
      </div>
    </ProtectedRoute>
  );
}
