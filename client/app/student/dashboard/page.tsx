"use client";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function StudentDashboard() {
  return (
    <ProtectedRoute allowedRoles={["Student"]}>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p>View your video lessons and attempt exams.</p>
      </div>
    </ProtectedRoute>
  );
}
