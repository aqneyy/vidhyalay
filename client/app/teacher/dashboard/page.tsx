"use client";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function TeacherDashboard() {
  return (
    <ProtectedRoute allowedRoles={["Teacher"]}>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <p>Upload videos, conduct exams, and view student performance.</p>
      </div>
    </ProtectedRoute>
  );
}
