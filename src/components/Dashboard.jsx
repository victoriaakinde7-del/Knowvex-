import React from "react"; import { useNavigate } from "react-router-dom";

export default function Dashboard() { const navigate = useNavigate();

return ( <div className="min-h-screen bg-[#f5f7fb] p-6"> {/* NAVBAR */} <div className="flex items-center justify-between mb-8"> <div className="flex items-center gap-2"> <div className="w-6 h-6 bg-blue-600 rounded-full"></div> <h1 className="text-xl font-semibold text-gray-800">Knowvex</h1> </div>

<div className="hidden md:flex gap-6 text-gray-500 text-sm">
      <span className="bg-blue-600 text-white px-4 py-1 rounded-full">Dashboard</span>
      <span>Courses</span>
      <span>Tutorials</span>
      <span>Certifications</span>
      <span>Schedule</span>
      <span>Messages</span>
    </div>

    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-white shadow rounded-full"></div>
      <div className="w-8 h-8 bg-white shadow rounded-full"></div>
      <div className="w-8 h-8 bg-white shadow rounded-full"></div>
    </div>
  </div>

  {/* HEADER */}
  <div className="flex justify-between items-center mb-6">
    <div>
      <p className="text-gray-400 text-sm">Welcome Back!</p>
      <h2 className="text-2xl font-semibold text-gray-800">Sinmileoluwa Akinde</h2>
    </div>

    <div className="text-right">
      <p className="text-gray-400 text-sm">17, Monday</p>
      <h3 className="text-lg font-semibold text-gray-700">April 2026</h3>
    </div>
  </div>

  {/* TOP GRID */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {/* ACTIVITY */}
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-gray-600">Activity</h3>
        <span className="text-xs text-gray-400">Weekly</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-800">834.6</h1>
      <p className="text-gray-400 text-sm">Hours Spent</p>

      <div className="mt-6 h-24 bg-gray-100 rounded-xl"></div>
    </div>

    {/* PROGRESS */}
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-gray-600 mb-2">Progress</h3>
      <h1 className="text-3xl font-bold">49%</h1>
      <p className="text-gray-400 text-sm">Total Activity</p>

      <div className="flex justify-between mt-6">
        {[75, 36, 58].map((val, i) => (
          <div key={i} className="w-16 h-16 rounded-full border-4 flex items-center justify-center text-sm">
            {val}%
          </div>
        ))}
      </div>

      <div className="flex justify-between text-sm mt-6 text-gray-500">
        <span>34 In Progress</span>
        <span>72 Completed</span>
        <span>18 Upcoming</span>
      </div>
    </div>

    {/* COURSE */}
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-gray-600 mb-2">Course</h3>
      <h2 className="font-semibold text-lg text-gray-800">
        Build A Navigation Hierarchy
      </h2>

      <div className="flex gap-2 mt-2 text-xs">
        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">UI Design</span>
        <span className="bg-gray-100 px-2 py-1 rounded">App</span>
        <span className="bg-gray-100 px-2 py-1 rounded">Illustration</span>
      </div>

      <p className="text-gray-400 text-sm mt-3">
        Designing navigation hierarchy is crucial for organizing content effectively.
      </p>

      <div className="mt-4">
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div className="bg-pink-500 h-2 rounded-full w-[78%]"></div>
        </div>
      </div>

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-4 w-full border rounded-full py-2 hover:bg-gray-50"
      >
        Continue Learning
      </button>
    </div>
  </div>

  {/* LOWER GRID */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
    {/* PLATFORM */}
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="mb-4 text-gray-600">By Platform</h3>

      <div className="space-y-4 text-sm">
        {["Artistic Algorithms", "Cirno Creations", "Futuristic Pixelworks", "Visionaries Painters"].map((item, i) => (
          <div key={i} className="flex justify-between">
            <span>{item}</span>
            <span className="text-gray-400">{[46.3, 27.9, 31.7, 19.4][i]}h</span>
          </div>
        ))}
      </div>
    </div>

    {/* SCHEDULE */}
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <div className="flex justify-between mb-4">
        <h3 className="text-gray-600">Schedule</h3>
        <span className="text-sm text-gray-400">Mon, 17 Oct 2027</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "UI/UX Design Principles for Mobile Applications",
            time: "11:30 pm - 12:30 am",
            name: "UI Poet",
            role: "UI/UX Designer"
          },
          {
            title: "Shape Product Research, Design, and UX Testing",
            time: "12:15 pm - 1:45 am",
            name: "Anjolaoluwa Akinde",
            role: "Product Manager"
          },
          {
            title: "A Guide to Successful Project Development",
            time: "3:00 am - 4:30 am",
            name: "Itunu Popoola",
            role: "Finance Manager"
          }
        ].map((card, i) => (
          <div key={i}>
            <p className="font-semibold text-sm text-gray-700">{card.title}</p>
            <p className="text-xs text-gray-400">{card.time}</p>

            <div className="flex items-center gap-2 mt-4">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div>
                <p className="text-sm font-medium">{card.name}</p>
                <p className="text-xs text-gray-400">{card.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

); }