import React, { useState } from "react";
import { Link,} from "react-router-dom";

const BASE_URL = "https://simple-crud-backend-6o49.onrender.com";

export default function ResetPassword() {
  const { token } = useParams(); // from URL
  const navigate = useNavigate();

  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      return setMessage("Passwords do not match");
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        `${BASE_URL}/api/auth/reset-password/${token}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            password: form.password,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage("Password reset successful!");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage(data.message || "Something went wrong");
      }
    } catch (err) {
      setMessage("Server error");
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
        
        {/* LEFT */}
        <div>
          <h1 className="text-xl font-bold text-gray-700 mb-10">
            Knowvex
          </h1>

          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            Enter Password
          </h2>

          <p className="text-gray-500 mb-6">
            Your new password must be at least 8 characters and include a number or symbol.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full border rounded-full px-4 py-3 outline-none"
              value={form.password}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="w-full border rounded-full px-4 py-3 outline-none"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="w-full bg-linear-to-r from-blue-500 to-blue-700 text-white py-3 rounded-full font-medium"
              disabled={loading}
            >
              {loading ? "Loading..." : "⚡ Reset Password"}
            </button>
          </form>

          {message && (
            <p className="text-sm text-gray-500 mt-4">{message}</p>
          )}

          <p className="mt-6 text-sm text-gray-500">
            Back to{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </div>

        {/* RIGHT IMAGE */}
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

            </div>
        </div>
      </div>
    </div>
  );
}