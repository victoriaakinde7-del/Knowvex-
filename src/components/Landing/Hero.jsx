import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <section className="text-center px-6 py-20">
      <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm mb-4">
        Beta · AI Powered Learning
      </div>

      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl mx-auto">
        The smartest way to grow your{" "}
        <span className="text-blue-600">professional skills</span>
      </h1>

      <p className="text-gray-500 mt-6 max-w-xl mx-auto">
        Knowvex uses AI to build personalized learning paths, tutor you in
        real time, and help you master the skills that move your career
        forward.
      </p>

      <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
        <Link
          to="/signup"
          className="bg-blue-600 text-white px-6 py-3 rounded-full"
        >
          ⚡ Start Learning Free
        </Link>

        <button className="border px-6 py-3 rounded-full">
          See How It Works
        </button>
      </div>
    </section>
  );
}