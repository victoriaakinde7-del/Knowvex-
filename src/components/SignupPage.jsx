import React, { useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "https://simple-crud-backend-6o49.onrender.com";

export default function SignupPage() { const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", });

const [loading, setLoading] = useState(false); const [message, setMessage] = useState("");

const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

const handleSubmit = async (e) => { e.preventDefault(); setLoading(true); setMessage("");

try {
  const res = await fetch(`${BASE_URL}/api/v1/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      first_name: form.firstName,
      last_name: form.lastName,
      email: form.email,
      password: form.password,
    }),
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.message || "Signup failed");

  localStorage.setItem("token", data.access_token);
  setMessage("✅ Account created successfully");

  setForm({ firstName: "", lastName: "", email: "", password: "" });
} catch (err) {
  setMessage("❌ " + err.message);
} finally {
  setLoading(false);
}

};

return ( <div className="relative min-h-screen bg-[#f7f9fc] flex items-center justify-center overflow-hidden px-4"> {/* Background Circles */} <div className="absolute w-40 h-40 bg-blue-500 rounded-full top-10 left-1/2 -translate-x-1/2"></div> <div className="absolute w-40 h-40 bg-blue-400/40 rounded-full bottom-10 right-10"></div>

{/* Login Button */}
  <div className="absolute top-6 right-6 md:right-10">
          <div className="bg-white shadow px-4 py-2 rounded-full text-sm">
            <span className="text-gray-500">
              Don't have an account?{" "}
              <Link to="/login" className="text-blue-600">
                Go to Login
              </Link>
            </span>
          </div>
        </div>
  

  {/* Main Card */}
  <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl flex overflow-hidden z-10">
    {/* LEFT */}
    <div className="w-full md:w-1/2 p-6 md:p-12">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-7 h-7 rounded-full bg-blue-600"></div>
        <h1 className="font-semibold text-lg">Knowvex</h1>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
        Join thousands of ambitious professionals
      </h2>
      <p className="text-gray-500 mb-6">
        Start building skills that move your career forward.
      </p>

      <button className="w-full border rounded-full py-3 flex items-center justify-center gap-2 mb-4 hover:bg-gray-100">
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" />
        <span className="text-sm font-medium">Sign Up with Google</span>
      </button>

      <p className="text-center text-gray-400 text-sm mb-4">
        Or, sign up with your email
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="First Name"
            required
            className="w-full px-4 py-3 rounded-full bg-gray-100 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            required
            className="w-full px-4 py-3 rounded-full bg-gray-100 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
          className="w-full px-4 py-3 rounded-full bg-gray-100 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
          className="w-full px-4 py-3 rounded-full bg-gray-100 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <Link
          to="/dashboard"
          className="block text-center w-full bg-blue-600 text-white py-3 rounded-full"
        >
          Start Learning Free
        </Link>
        
      </form>

      {message && (
        <p className="text-center mt-4 text-sm text-gray-600">{message}</p>
      )}

      <div className="flex justify-between text-sm text-gray-400 mt-6">
        <span>Customer Support</span>
        <span>Terms of Service</span>
      </div>
    </div>

    {/* RIGHT */}
    <div className="hidden md:flex w-1/2 p-6">
      <div className="relative w-full h-full rounded-3xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
          <h3 className="text-2xl font-bold mb-2">
            The smartest investment I made in myself.
          </h3>
          <p className="text-sm opacity-80">Sinmileoluwa A. • Frontend Developer</p>
        </div>
      </div>
    </div>
  </div>
</div>

); }