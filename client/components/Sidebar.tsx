"use client";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r p-4">
      <div className="mb-6 px-2">
        <h3 className="text-lg font-bold text-gray-800">Dashboard</h3>
      </div>
      <nav className="space-y-1 text-sm">
        <Link href="/teacher/dashboard" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100">Overview</Link>
        <Link href="/teacher/videos" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100">Videos</Link>
        <Link href="/teacher/exams" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100">Exams</Link>
        <Link href="/teacher/students" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100">Students</Link>
        <Link href="/teacher/reports" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100">Reports</Link>
        <Link href="/teacher/settings" className="block rounded px-3 py-2 text-gray-700 hover:bg-gray-100">Settings</Link>
      </nav>
    </aside>
  );
}
