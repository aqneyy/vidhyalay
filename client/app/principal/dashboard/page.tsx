"use client";
import ProtectedRoute from "../../components/ProtectedRoute";
import Sidebar from "../../../components/Sidebar";

export default function AdminDashboard() {
  return (
    <ProtectedRoute allowedRoles={["Admin"]}>
      <div className="flex min-h-[70vh]">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p>Manage teachers, students, and system settings here.</p>
        </main>
      </div>
    </ProtectedRoute>
  );
}
