import React from "react";
import { Link } from "react-router-dom";


export default function HowItWorks() {
  return (
    <section className="px-6 md:px-16 py-24 bg-white">
      
      {/* HEADER */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-800">
          How it works
        </h2>
        <p className="text-gray-500 mt-3">
          Three steps to accelerated professional growth.
        </p>
      </div>

      {/* STEP 1 */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        
        {/* LEFT (tags box) */}
        <div className="bg-gray-50 p-8 rounded-2xl">
          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            {[
              "Social", "Blogs", "SEO", "E-Commerce",
              "Website", "Digital Ads", "Social Media",
              "Email", "Business", "Sales"
            ].map((item, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white rounded-full shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT (text) */}
        <div>
          <h3 className="text-3xl font-semibold text-gray-800 mb-3">
            Choose a learning goal
          </h3>
          <p className="text-gray-500 max-w-md">
            Browse skill tracks by role, industry, or outcome — from product 
            management to data analysis to executive leadership.
          </p>
        </div>
      </div>

      {/* STEP 2 */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        
        {/* LEFT (text) */}
        <div>
          <h3 className="text-3xl font-semibold text-gray-800 mb-3">
            Build your learning profile
          </h3>
          <p className="text-gray-500 max-w-md">
            Knowvex assesses what you already know and tailors your path, 
            pacing, and content format to fit your schedule.
          </p>
        </div>

        {/* RIGHT (form mock UI) */}
        <div className="bg-gray-50 p-8 rounded-2xl space-y-4">
          <input
            placeholder="Brand/Product name"
            className="w-full border rounded-lg px-4 py-2 text-sm"
          />
          <input
            placeholder="Describe your product"
            className="w-full border rounded-lg px-4 py-2 text-sm"
          />
          <select className="w-full border rounded-lg px-4 py-2 text-sm">
            <option>Choose a tone</option>
            <option>Friendly</option>
            <option>Professional</option>
          </select>
        </div>
      </div>

      {/* STEP 3 */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT (AI copy box) */}
        <div className="bg-gray-50 p-8 rounded-2xl">
          <p className="text-xs text-gray-400 mb-2">50 copy</p>

          <div className="text-sm text-gray-500 space-y-2 mb-4">
            <p>Suggestions:</p>
            <ul className="list-disc list-inside">
              <li>Make it friendly</li>
              <li>Make it shorter</li>
              <li>Improve the copy</li>
            </ul>
          </div>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm">
            Generate Copy ✨
          </button>
        </div>

        {/* RIGHT (text) */}
        <div>
          <h3 className="text-3xl font-semibold text-gray-800 mb-3">
            Learn, practice, and advance
          </h3>
          <p className="text-gray-500 max-w-md">
            AI tutoring, real-world projects, and smart reviews keep you sharp 
            and moving forward at every stage.
          </p>
        </div>
      </div>

    </section>
  );
}