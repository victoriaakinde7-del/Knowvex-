import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
<footer className="px-6 md:px-20 py-10 bg-white relative overflow-hidden">
  
  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
    
    {/* LOGO */}
    <div className="flex items-center gap-2 text-gray-700 font-semibold">
      <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
      Knowvex
    </div>

    {/* SOCIALS */}
    <div className="flex items-center gap-6 text-gray-500 text-sm">
      <span className="cursor-pointer hover:text-gray-800">Instagram</span>
      <span className="cursor-pointer hover:text-gray-800">X</span>
      <span className="cursor-pointer hover:text-gray-800">YouTube</span>
    </div>

    {/* COPYRIGHT */}
    <p className="text-gray-400 text-sm">
      ©️ 2026 Knowvex. All rights reserved.
    </p>
  </div>

  {/* BIG FADED TEXT BACKGROUND */}
  <div className="absolute -bottom-10 left-0 w-full text-[120px] md:text-[180px] font-bold text-gray-100 text-center pointer-events-none select-none">
    Knowvex
  </div>
</footer>
);
}
