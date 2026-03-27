import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
<section className="px-6 md:px-20 py-20 bg-white">
  <div className="grid md:grid-cols-2 gap-12 items-center">
    
    {/* LEFT TEXT */}
    <div>
      <h2 className="text-3xl md:text-5xl font-semibold text-gray-800 leading-tight">
        A career-ready portfolio in weeks
      </h2>

      <p className="text-gray-500 mt-6 max-w-md">
        Every course you complete on Knowvex generates verified projects you
        can showcase to employers. Build real proof of your skills, not just
        certificates.
      </p>

      <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-full">
        Start Building Your Portfolio
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="rounded-2xl overflow-hidden shadow-lg">
      <img
        src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
        alt="portfolio"
        className="w-full h-full object-cover"
      />
    </div>
  </div>
</section>
);
}