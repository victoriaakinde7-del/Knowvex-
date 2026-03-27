import React from "react";
import { Link } from "react-router-dom";

export default function Features() {
  return (
    <section id="features" className="px-6 py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-2">Why Knowvex?</h2>
        <p className="text-gray-400 text-sm mb-10">
          Knowvex understands where you are, where you're going, and builds the exact path.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* LEFT */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-gray-500 text-sm mb-4">Describe what you want to learn</p>

            <input
              type="text"
              placeholder="e.g. Web development"
              className="w-full border rounded-full px-4 py-2 mb-3 text-sm"
            />

            <select className="w-full border rounded-full px-4 py-2 mb-4 text-sm">
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <button className="w-full bg-blue-600 text-white py-2 rounded-full text-sm">
              Generate Learning Path ✨
            </button>
          </div>

          {/* RIGHT */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Multilingual</h3>
            <p className="text-gray-400 text-sm mb-6">
              Learn in the language you think best in. Supports global content parity.
            </p>

            <div className="grid grid-cols-3 gap-3 text-xs text-gray-600">
              <span>English</span>
              <span>Français</span>
              <span>Español</span>
              <span>Deutsch</span>
              <span>Português</span>
              <span>Italiano</span>
              <span>日本語</span>
              <span>한국어</span>
              <span>العربية</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
