import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const BASE_URL = "https://simple-crud-backend-6o49.onrender.com";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${BASE_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("token", data.access_token);
      setMessage("✅ Login successful");

      navigate("/dashboard"); // redirect

    } catch (err) {
      setMessage("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f7f9fc] flex items-center justify-center overflow-hidden px-4">

      {/* Background */}
      <div className="absolute w-40 h-40 bg-blue-500 rounded-full top-10 left-1/2 -translate-x-1/2"></div>
      <div className="absolute w-40 h-40 bg-blue-400/40 rounded-full bottom-10 right-10"></div>

      {/* Top Right */}
      <div className="absolute top-6 right-6 md:right-10">
        <div className="bg-white shadow px-4 py-2 rounded-full text-sm">
          <span className="text-gray-500">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600">
              Go to Signup
            </Link>
          </span>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl flex overflow-hidden z-10">

        {/* LEFT */}
        <div className="w-full md:w-1/2 p-6 md:p-12">

          <Link to="/pages" className="flex items-center gap-2 mb-8">
            <div className="w-7 h-7 bg-blue-600 rounded-full"></div>
            <h1 className="font-semibold text-lg">Knowvex</h1>
          </Link>

          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Welcome back
          </h2>

          <p className="text-gray-500 mb-6">
            Pick up right where you left off.
          </p>

          <button className="w-full border rounded-full py-3 flex items-center justify-center gap-2 mb-4 hover:bg-gray-100">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" />
        <span className="text-sm font-medium">Continue with Google</span>
      </button>

      <p className="text-center text-gray-400 text-sm mb-4">
        Or, continue with your email
      </p>


          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-full bg-gray-100"
              required
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-3 rounded-full bg-gray-100"
              required
            />

            <Link
  to="/dashboard"
  className="bg-blue-600 text-white px-6 py-3 rounded-full"
>
  Continue Learning
</Link>
          </form>

          {message && (
            <p className="mt-4 text-sm text-center">{message}</p>
          )}
          

        </div>

        {/* RIGHT */}
        <div className="hidden md:flex w-1/2 p-6">
          <div className="relative w-full h-full rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">
                My AI tutor never sleeps. Neither does my growth.
              </h3>
              <p className="text-sm opacity-80">
                Victoria A. • Frontend Developer
              </p>
            </div>
            <Link to="/forgot-password" className="text-blue-600 hover:underline">  Forgot Password?</Link>
          </div>
        </div>

      </div>
    </div>
  );
}