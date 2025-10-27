"use client";
import React from "react";
import NavBar from "../components/NavBar";

export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-gray-50">
      <NavBar />
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:flex lg:items-center lg:justify-between lg:py-24 lg:px-8">
          <div className="max-w-xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Vidhyalay — School Management
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              A lightweight school management platform for video classes, exams, progress and communication.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="/login"
                className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white shadow-sm hover:bg-blue-700"
              >
                Sign in
              </a>
              <a
                href="/register"
                className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm hover:bg-gray-50"
              >
                Register
              </a>
            </div>
          </div>

          <div className="mt-10 lg:mt-0">
            <div className="w-full max-w-md overflow-hidden rounded-lg bg-gray-100 p-6 shadow">
              <h3 className="text-xl font-semibold text-gray-800">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-gray-700">
                <li>
                  <a href="#about" className="hover:underline">About Vidhyalay</a>
                </li>
                <li>
                  <a href="#contact" className="hover:underline">Contact Support</a>
                </li>
                <li>
                  <a href="/teacher/exams" className="hover:underline">Teacher: Exams</a>
                </li>
                <li>
                  <a href="/student/videos" className="hover:underline">Student: Videos</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900">About</h2>
        <p className="mt-4 text-gray-700">
          Vidhyalay helps teachers create video-based lessons, attach exams, and track student progress. It is built with Next.js and Express.
        </p>
      </section>

      <section id="contact" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">Contact</h2>
          <p className="mt-4 text-gray-700">For support, email <a href="mailto:support@vidhyalay.local" className="text-blue-600">support@vidhyalay.local</a></p>

          <form className="mt-6 max-w-md">
            <label className="block">
              <span className="text-gray-700">Your email</span>
              <input className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="you@example.com" />
            </label>

            <label className="mt-4 block">
              <span className="text-gray-700">Message</span>
              <textarea className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" rows={4} placeholder="How can we help?" />
            </label>

            <div className="mt-4">
              <button type="button" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Send</button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Vidhyalay. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
