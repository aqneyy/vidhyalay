"use client";
import React from "react";
import Link from "next/link";

export default function RegisterLanding() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full space-y-6 p-8 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-bold text-center">Create an account</h1>
        <p className="text-center text-gray-600">Choose your role to register</p>

        <div className="space-y-3">
          <Link href="/register/teacher" className="block w-full text-center rounded-md bg-blue-600 px-4 py-3 text-white hover:bg-blue-700">Register as Teacher</Link>
          <Link href="/register/student" className="block w-full text-center rounded-md border border-gray-200 px-4 py-3 text-gray-700 hover:bg-gray-100">Register as Student</Link>
          <Link href="/register/parent" className="block w-full text-center rounded-md border border-gray-200 px-4 py-3 text-gray-700 hover:bg-gray-100">Register as Parent</Link>
        </div>

        <p className="text-sm text-center text-gray-500">Already have an account? <Link href="/login" className="text-blue-600">Sign in</Link></p>
      </div>
    </div>
  );
}
