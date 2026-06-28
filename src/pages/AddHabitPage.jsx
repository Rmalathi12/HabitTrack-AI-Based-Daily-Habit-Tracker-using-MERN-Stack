import React, { useState } from "react";
import { useNavigate } from "react-router";

function AddHabitPage() {
  const navigate = useNavigate();

  // Controlled Form parameters
  const [habitName, setHabitName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("Daily"); // Daily, Weekly, Custom
  const [reminderTime, setReminderTime] = useState("08:00");
  const [selectedColor, setSelectedColor] = useState("indigo");

  // Local static AI dynamic selections matrix layout arrays
  const aiSuggestions = [
    "Meditate for 10 minutes",
    "Practice gratitude",
    "No phone 1st hour",
    "Plan tomorrow",
    "Write in journal"
  ];

  const colorOptions = [
    { id: "indigo", bg: "bg-indigo-600" },
    { id: "blue", bg: "bg-blue-500" },
    { id: "purple", bg: "bg-purple-500" },
    { id: "emerald", bg: "bg-emerald-500" },
    { id: "amber", bg: "bg-amber-500" },
    { id: "rose", bg: "bg-rose-500" }
  ];

  // Logic submission pipeline parsing actions
  const handleCreateHabit = (e) => {
    e.preventDefault();
    if (!habitName.trim()) return;

    const newHabitObj = {
      name: habitName.trim(),
      description: description.trim(),
      frequency,
      time: reminderTime,
      color: selectedColor
    };

    // Pull current, append, and patch save inside storage matrices
    const existingHabits = localStorage.getItem("dashboard_habits");
    const habitsList = existingHabits ? JSON.parse(existingHabits) : [];
    
    const updatedList = [...habitsList, newHabitObj];
    localStorage.setItem("dashboard_habits", JSON.stringify(updatedList));

    // Bounce execution path safely backwards
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      {/* ================= SHARED HEADER NAVIGATION TOPPING ================= */}
      <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Dashboard</span>
          </button>
          <span className="font-black text-sm tracking-tight text-slate-400 uppercase">HabitTrack Workspace</span>
        </div>
      </header>

      {/* ================= WORKSPACE INTERACTION MATRIX ================= */}
      <main className="flex-grow p-4 sm:p-6 md:p-10 max-w-xl mx-auto w-full">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm space-y-6">
          
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Create New Habit</h1>
            <p className="text-slate-400 font-medium text-xs mt-0.5">Design a micro-behavior block with trigger notifications</p>
          </div>

          <form onSubmit={handleCreateHabit} className="space-y-5">
            {/* Field Block: Name input box */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Habit Name</label>
              <input
                type="text"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
                placeholder="e.g. Read 20 Pages"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/10 focus:border-indigo-600 transition"
                required
              />
            </div>

            {/* Field Block: AI Intelligent recommendations overlay */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 flex items-center gap-1">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                AI Suggestions
              </span>
              <div className="flex flex-wrap gap-1.5">
                {aiSuggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setHabitName(suggestion)}
                    className="text-xs font-semibold px-2.5 py-1.5 bg-amber-50 text-amber-800 border border-amber-100 rounded-lg hover:bg-amber-100/70 transition"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Field Block: Description textarea */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Description (Optional)</label>
              <textarea
                rows="2"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your structural routine cues..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-300 transition resize-none"
              />
            </div>

            {/* Field Block: Frequency selections matrices layout */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Frequency</label>
              <div className="grid grid-cols-3 gap-2">
                {["Daily", "Weekly", "Custom"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFrequency(type)}
                    className={`py-2 text-xs font-black rounded-xl border transition ${
                      frequency === type
                        ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Field Block: Reminder alarm clock element input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Reminder Time</label>
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:border-indigo-600 transition"
              />
            </div>

            {/* Field Block: Square Accent Color Boards selector matrix */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block">Accent Theme Color</label>
              <div className="flex items-center space-x-2.5">
                {colorOptions.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(color.id)}
                    className={`w-8 h-8 rounded-xl border-2 transition-all ${color.bg} ${
                      selectedColor === color.id
                        ? "border-slate-900 ring-2 ring-slate-900/10 scale-110 shadow-sm"
                        : "border-transparent opacity-80 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Action Controller Submission Box */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 text-white font-black text-sm rounded-xl shadow-md shadow-indigo-100 hover:bg-indigo-700 transition transform active:scale-[0.99]"
              >
                Create Habit
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

export default AddHabitPage;