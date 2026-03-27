import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="bg-white text-gray-800">
      <section className="text-center py-12">
        <div className="mt-12 text-gray-400 text-sm">
          TRUSTED BY 1000+ PROFESSIONALS AT
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-4 text-gray-400">
          <span>Tesla</span>
          <span>Decathlon</span>
          <span>P&G</span>
          <span>Samsung</span>
          <span>Forbes</span>
          <span>IBM</span>
          <span>Walmart</span>
        </div>
      </section>
    </div>
  );
}