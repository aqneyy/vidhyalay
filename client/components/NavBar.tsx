"use client";
import Link from "next/link";
import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-blue-600">
              Vidhyalay
            </Link>
            <nav className="hidden md:flex md:ml-6 space-x-4">
              <Link href="#home" className="text-gray-700 hover:text-blue-600">
                Home
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-blue-600">
                About
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-blue-600">
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex items-center">
            <div className="hidden md:flex md:items-center md:space-x-3">
              <Link href="/login" className="px-3 py-1 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">
                Sign in
              </Link>
              <Link href="/register" className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-700">
                Register
              </Link>
            </div>

            <button
              className="inline-flex items-center md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="#home" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700">
              Home
            </Link>
            <Link href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700">
              About
            </Link>
            <Link href="#contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700">
              Contact
            </Link>
            <Link href="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700">
              Sign in
            </Link>
            <Link href="/register" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700">
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
