"use client";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function ParentDashboard() {
  return (
    <ProtectedRoute allowedRoles={["Parent"]}>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p>Chat with teachers and monitor student progress.</p>
      </div>
    </ProtectedRoute>
  );
}
