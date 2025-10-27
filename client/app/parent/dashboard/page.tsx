"use client";
import ProtectedRoute from "../../components/ProtectedRoute";
import Sidebar from "../../../components/Sidebar";

export default function ParentDashboard() {
  return (
    <ProtectedRoute allowedRoles={["Parent"]}>
      <div className="flex min-h-[70vh]">
        <Sidebar />
        <main className="flex-1 p-6">
          <h1 className="text-2xl font-bold">Parent Dashboard</h1>
          <p>Chat with teachers and monitor student progress.</p>
        </main>
      </div>
    </ProtectedRoute>
  );
}
