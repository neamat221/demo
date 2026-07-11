import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Header from "./components/Header";
import Home from "./pages/Home";

// Placeholder views for standard navigation links
const About = () => (
  <div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-600">
    <h2 className="text-3xl font-bold font-serif mb-4 text-gray-800">
      About Us
    </h2>
    <p>
      Welcome to The Dragon News. Delivering quality journalism without fear or
      favour.
    </p>
  </div>
);

const Career = () => (
  <div className="max-w-7xl mx-auto px-4 py-12 text-center text-gray-600">
    <h2 className="text-3xl font-bold font-serif mb-4 text-gray-800">
      Careers
    </h2>
    <p>
      Join our team of dedicated reporters and designers. Check back soon for
      openings!
    </p>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900 font-sans antialiased">
        {/* Persistent Branding, Ticker, and Main Nav Links */}
        <Header />

        {/* Core Router Outlet */}
        <main>
          <Routes>
            {/* Main Application Feed */}
            <Route path="/" element={<Home />} />

            {/* Dynamic Category Filtering Route */}
            <Route path="/category/:id" element={<Home />} />

            {/* Static Navigation Routes */}
            <Route path="/about" element={<About />} />
            <Route path="/career" element={<Career />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
