import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="bg-white text-gray-800">

      <nav className="flex items-center justify-between px-8 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">Knowvex</h1>

        <div className="hidden md:flex gap-8 text-gray-600">
          <a href="#features">Features</a>
          <a href="#how">How it Works</a>
          <a href="#pricing">Pricing</a>
        </div>

        <Link
          to="/signup"
          className="bg-blue-600 text-white px-5 py-2 rounded-full"
        >
          Get Started for Free
        </Link>
      </nav>
      </div>
  );
}