import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
<section className="px-6 md:px-20 py-20 bg-gray-50 text-center">
  
  <h2 className="text-3xl md:text-5xl font-semibold text-gray-800">
    Choose a pricing plan
  </h2>

  <p className="text-gray-500 mt-4">
    No hidden fees. Cancel anytime.
  </p>

  {/* TOGGLE (optional visual) */}
  <div className="flex justify-center gap-4 mt-6 text-sm">
    <span className="font-medium text-gray-700">Monthly</span>
    <span className="text-gray-400">Yearly</span>
  </div>

  {/* PRICING CARDS */}
  <div className="grid md:grid-cols-3 gap-8 mt-12">
    
    {/* STARTER */}
    <div className="bg-white p-8 rounded-2xl shadow text-left">
      <h3 className="text-lg font-semibold">Starter</h3>
      <p className="text-gray-500 text-sm mt-2">
        Begin your learning journey at no cost.
      </p>

      <h1 className="text-4xl font-bold mt-6">$0<span className="text-sm font-normal">/mo</span></h1>

      <ul className="mt-6 space-y-2 text-sm text-gray-600">
        <li>✔ 1 language</li>
        <li>✔ Basic AI tools</li>
        <li>✔ Limited projects</li>
      </ul>

      <button className="mt-6 w-full border rounded-full py-2">
        Get Started
      </button>
    </div>

    {/* GROWTH (highlighted) */}
    <div className="bg-blue-600 text-white p-8 rounded-2xl shadow text-left scale-105">
      <h3 className="text-lg font-semibold">Growth</h3>
      <p className="text-blue-100 text-sm mt-2">
        For professionals serious about leveling up.
      </p>

      <h1 className="text-4xl font-bold mt-6">$15<span className="text-sm font-normal">/mo</span></h1>

      <ul className="mt-6 space-y-2 text-sm">
        <li>✔ 25+ languages</li>
        <li>✔ Advanced AI tools</li>
        <li>✔ Unlimited projects</li>
      </ul>

      <button className="mt-6 w-full bg-white text-blue-600 rounded-full py-2">
        Get Started
      </button>
    </div>

    {/* PRO */}
    <div className="bg-white p-8 rounded-2xl shadow text-left">
      <h3 className="text-lg font-semibold">Pro</h3>
      <p className="text-gray-500 text-sm mt-2">
        Unlimited access for high-performers and teams.
      </p>

      <h1 className="text-4xl font-bold mt-6">$60<span className="text-sm font-normal">/mo</span></h1>

      <ul className="mt-6 space-y-2 text-sm text-gray-600">
        <li>✔ Everything in Growth</li>
        <li>✔ Team collaboration</li>
        <li>✔ Priority support</li>
      </ul>

      <button className="mt-6 w-full border rounded-full py-2">
        Get Started
      </button>
    </div>

  </div>
</section>
);
}