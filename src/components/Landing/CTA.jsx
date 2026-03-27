import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
<section className="px-6 md:px-20 py-20 bg-white">
  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
    
    {/* TEXT */}
    <h2 className="text-3xl md:text-5xl font-semibold text-gray-800">
      Learn. Advance. Deliver.
    </h2>

    {/* BUTTON */}
    <Link
      to="/signup"
      className="bg-blue-600 text-white px-6 py-3 rounded-full whitespace-nowrap"
    >
      Get Started It’s Free
    </Link>
  </div>
</section>
);
}