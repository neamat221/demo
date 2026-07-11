import React from "react";
import { Link } from "react-router";

export default function Header() {
  return (
    <header className="max-w-7xl mx-auto px-4 py-6 border-b border-gray-200">
      <div className="text-center">
        <h1 className="font-serif text-5xl font-black tracking-wide text-gray-800">
          The Dragon News
        </h1>
        <p className="text-gray-500 font-medium my-2 text-sm">
          Journalism Without Fear or Favour
        </p>
        <p className="text-gray-700 font-semibold text-sm">
          Sunday, <span className="text-gray-500">November 27, 2025</span>
        </p>
      </div>

      {/* Latest News Ticker */}
      <div className="flex items-center bg-gray-100 p-2 my-6 rounded">
        <span className="bg-rose-600 text-white font-bold px-4 py-1.5 rounded-sm text-sm mr-4">
          Latest
        </span>
        <div className="text-sm font-semibold truncate text-gray-700">
          Match Highlights: Germany vs Spain — as it happened ! Match
          Highlights: Germany vs Spain as...
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="flex justify-between items-center py-2">
        <div className="flex gap-6 mx-auto pl-24 font-medium text-gray-600">
          <Link to="/" className="hover:text-rose-600 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-rose-600 transition">
            About
          </Link>
          <Link to="/career" className="hover:text-rose-600 transition">
            Career
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-gray-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
          </div>
          <button className="bg-gray-800 text-white font-bold px-6 py-2 rounded-sm text-sm hover:bg-gray-700 transition">
            Login
          </button>
        </div>
      </nav>
    </header>
  );
}
