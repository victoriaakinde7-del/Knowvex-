import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
<section className="px-6 md:px-20 py-20 bg-white text-center relative overflow-hidden">
  
  <h2 className="text-3xl md:text-5xl font-semibold text-gray-800">
    Learners who mean business
  </h2>

  <p className="text-gray-500 mt-3">
    Real professionals. Real results.
  </p>

  {/* TESTIMONIAL CARD */}
  <div className="mt-12 flex justify-center">
    <div className="max-w-sm">
      
      <div className="relative">
        {/* IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2"
          alt="testimonial"
          className="rounded-2xl w-full h-80 object-cover"
        />

        {/* ARROWS */}
        <button className="absolute -left-5 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full">
          ‹
        </button>
        <button className="absolute -right-5 top-1/2 -translate-y-1/2 bg-white shadow p-2 rounded-full">
          ›
        </button>
      </div>

      {/* TEXT */}
      <p className="text-gray-500 text-sm mt-6">
        Knowvex gave me a structured path when I had no idea where to start. 
        I got promoted within 4 months of completing my first track.
      </p>

      <p className="mt-4 font-medium text-gray-700 text-sm">
        Sinmileoluwa Akinde., Frontennd Developer, Lagos
      </p>
    </div>
  </div>
</section>
);
}
