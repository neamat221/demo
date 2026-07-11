import React from "react";

export default function RightSidebar() {
  return (
    <aside className="space-y-6">
      {/* Login Section */}
      <div>
        <h3 className="font-bold text-lg mb-3 text-gray-800">Login With</h3>
        <div className="space-y-2">
          <button className="w-full flex items-center justify-center gap-2 border border-blue-400 text-blue-500 py-2 rounded text-sm font-medium hover:bg-blue-50">
            🌐 Login with Google
          </button>
          <button className="w-full flex items-center justify-center gap-2 border border-gray-800 text-gray-800 py-2 rounded text-sm font-medium hover:bg-gray-50">
            🐱 Login with Github
          </button>
        </div>
      </div>

      {/* Find Us Section */}
      <div>
        <h3 className="font-bold text-lg mb-3 text-gray-800">Find Us On</h3>
        <div className="border border-gray-200 rounded divide-y divide-gray-200 text-sm font-medium text-gray-500">
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
          >
            🔵 Facebook
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
          >
            🔷 Twitter
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50"
          >
            📸 Instagram
          </a>
        </div>
      </div>

      {/* Q-Zone Section */}
      <div className="bg-gray-100 p-4 rounded">
        <h3 className="font-bold text-lg mb-4 text-gray-800">Q-Zone</h3>
        <div className="space-y-4">
          <div className="bg-white p-2 rounded border border-gray-200 text-center">
            <img
              src="https://placehold.co/200x120"
              alt="Swimming"
              className="w-full rounded mb-1"
            />
            <span className="text-xs font-bold text-gray-700">Swimming</span>
          </div>
          <div className="bg-white p-2 rounded border border-gray-200 text-center">
            <img
              src="https://placehold.co/200x120"
              alt="Class"
              className="w-full rounded mb-1"
            />
            <span className="text-xs font-bold text-gray-700">Class</span>
          </div>
          <div className="bg-white p-2 rounded border border-gray-200 text-center">
            <img
              src="https://placehold.co/200x120"
              alt="Play Ground"
              className="w-full rounded mb-1"
            />
            <span className="text-xs font-bold text-gray-700">Play Ground</span>
          </div>
        </div>
      </div>

      {/* Background Graphic Box */}
      <div className="bg-gradient-to-b from-indigo-950 to-purple-950 h-80 rounded-md flex items-center justify-center p-6 text-center">
        <h4 className="text-white font-bold text-xl leading-relaxed">
          Create an Amazing Newspaper
        </h4>
      </div>
    </aside>
  );
}
