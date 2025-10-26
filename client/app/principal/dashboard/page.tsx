"use client";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function AdminDashboard() {
  return (
    <ProtectedRoute allowedRoles={["Admin"]}>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p>Manage teachers, students, and system settings here.</p>
      </div>
    </ProtectedRoute>
  );
}
