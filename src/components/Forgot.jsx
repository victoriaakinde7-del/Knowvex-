import React, { useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "https://simple-crud-backend-6o49.onrender.com";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      setMessage(data.message || "Check your email for reset link");
    } catch (error) {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-white px-6 relative overflow-hidden">
      
      {/* BACKGROUND CIRCLES */}
      <div className="absolute w-72 h-72 bg-blue-200 rounded-full -top-20 left-[40%] opacity-50"></div>
      <div className="absolute w-72 h-72 bg-blue-200 rounded-full -bottom-25 -right-20 opacity-50"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT SIDE */}
        <div>
          {/* LOGO */}
          <h1 className="text-xl font-bold text-gray-700 mb-10">
            Knowvex
          </h1>

          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            Forgot Password
          </h2>

          <p className="text-gray-500 mb-6">
            No worries. Enter the email address linked to your account
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-full px-4 py-3 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Link
              to="/dashboard"
              className="block text-center w-full bg-blue-600 text-white py-3 rounded-full"
            >
              Continue
            </Link>
          </form>

          {message && (
            <p className="text-sm text-gray-500 mt-4">{message}</p>
          )}

          {/* BACK TO LOGIN */}
          <p className="mt-6 text-sm text-gray-500">
            Remember your password?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="study"
            className="rounded-2xl object-cover w-full h-125"
          />

          <div className="absolute bottom-6 left-6 text-white">
            <h3 className="text-xl font-semibold max-w-xs">
              My AI tutor never sleeps. Neither does my growth.
            </h3>
            <p className="text-sm mt-2">Sinmileoluwa A.</p>
          </div>
        </div>
      </div>
    </div>
  );
}