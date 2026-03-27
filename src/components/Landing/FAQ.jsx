import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div>

      {/* FAQ SECTION */}
      <section className="px-6 md:px-20 py-20 bg-gray-50 text-center">
        
        <h2 className="text-3xl md:text-5xl font-semibold text-gray-800">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-500 mt-3">
          Have another question? Please contact our team!
        </p>

        <div className="max-w-3xl mx-auto mt-12 text-left space-y-4">
          
          <details className="bg-white p-5 rounded-xl shadow cursor-pointer">
            <summary className="font-medium text-gray-800">
              What makes Knowvex different from other learning platforms?
            </summary>
            <p className="text-gray-500 text-sm mt-3">
              Knowvex doesn’t just offer courses, it builds a personalized learning system around you. 
              The AI adapts to your goals, pace, and existing knowledge in real time.
            </p>
          </details>

          <details className="bg-white p-5 rounded-xl shadow cursor-pointer">
            <summary className="font-medium text-gray-800">
              Can I learn at my own pace?
            </summary>
            <p className="text-gray-500 text-sm mt-3">
              Yes, all courses are self-paced and adapt to your schedule.
            </p>
          </details>

          <details className="bg-white p-5 rounded-xl shadow cursor-pointer">
            <summary className="font-medium text-gray-800">
              Is my progress tracked across sessions?
            </summary>
            <p className="text-gray-500 text-sm mt-3">
              Your progress is saved and tracked automatically across all sessions.
            </p>
          </details>

          <details className="bg-white p-5 rounded-xl shadow cursor-pointer">
            <summary className="font-medium text-gray-800">
              Do I get a certificate when I finish?
            </summary>
            <p className="text-gray-500 text-sm mt-3">
              Yes, you receive verified certificates for completed learning tracks.
            </p>
          </details>

          <details className="bg-white p-5 rounded-xl shadow cursor-pointer">
            <summary className="font-medium text-gray-800">
              Can I customize Knowvex for my team?
            </summary>
            <p className="text-gray-500 text-sm mt-3">
              Yes, we offer team plans with collaboration and admin features.
            </p>
          </details>

        </div>
      </section>

    </div>
  );
}