import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";

function CalendarPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Fallback / Mock Data matching your dashboard layout structure
  const initialHabits = location.state?.currentHabits || [
    {
      id: 1,
      name: "Morning Exercise",
      active: true,
      completed: true,
      streak: 5,
    },
    {
      id: 2,
      name: "Drink 8 Glasses Water",
      active: true,
      completed: true,
      streak: 12,
    },
    { id: 3, name: "Read 20 Pages", active: true, completed: false, streak: 2 },
  ];

  // Pick up active today values for highlight markers
  const realToday = new Date();
  const realDayNum = realToday.getDate();
  const realMonthNum = realToday.getMonth();
  const realYearNum = realToday.getFullYear();

  // 2. State Engines for Dynamic Navigation Dropdowns/Buttons
  const [currentMonthIndex, setCurrentMonthIndex] = useState(realMonthNum);
  const [currentYear, setCurrentYear] = useState(realYearNum);

  // Compute Dashboard States dynamically
  const activeHabits = initialHabits.filter((h) => h.active);
  const completedHabitsCount = activeHabits.filter((h) => h.completed).length;
  const totalActiveCount = activeHabits.length;

  // Calculate Progress Percentage
  const progressPercent =
    totalActiveCount > 0
      ? Math.round((completedHabitsCount / totalActiveCount) * 100)
      : 0;

  const highestStreak = activeHabits.reduce(
    (max, h) => (h.streak > max ? h.streak : max),
    0,
  );

  // Pack up state payload to preserve context data across pages
  const statePayload = { currentHabits: initialHabits };

  // Constants
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // 3. Navigation Controls Handlers
  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonthIndex(currentMonthIndex + 1);
    }
  };

  // 4. Dynamic Month Grid Layout Math Matrix
  const totalDaysInMonth = new Date(
    currentYear,
    currentMonthIndex + 1,
    0,
  ).getDate();
  const firstDayIndex = new Date(currentYear, currentMonthIndex, 1).getDay(); // 0 = Sunday

  const blankSpaces = Array(firstDayIndex).fill(null);
  const daysArray = Array.from({ length: totalDaysInMonth }, (_, i) => i + 1);
  const username = localStorage.getItem("username") || "User";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      {/* ================= SHARED TOP NAVIGATION BAR ================= */}
      <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center space-x-2.5 text-slate-900 cursor-pointer"
            onClick={() => navigate("/dashboard", { state: statePayload })}
          >
            <div className="p-2 bg-slate-950 text-white rounded-xl shadow-sm">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </div>
            <span className="font-black text-lg tracking-tight">
              HabitTrack
            </span>
          </div>

          <nav className="flex items-center space-x-1 sm:space-x-2">
            {/* Dashboard Navigation Option */}
            <button
              onClick={() => navigate("/dashboard", { state: statePayload })}
              className="flex items-center space-x-2 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"
                />
              </svg>
              <span>Dashboard</span>
            </button>

            {/* Analytics Navigation Option */}
            <button
              onClick={() => navigate("/analytics")}
              className="flex items-center space-x-2 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"
                />
              </svg>
              <span>Analytics</span>
            </button>

            {/* Calendar Navigation Option */}
            <button className="flex items-center space-x-2 px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 bg-slate-100 rounded-xl transition">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Calendar</span>
            </button>
          </nav>

          <div className="flex items-center space-x-3 pl-2 sm:pl-4 border-l border-slate-100">
            {/* Settings Gear Button Trigger */}
            <button
              onClick={() => navigate("/settings", { state: statePayload })}
              className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>

            {/* Circle Avatar Profile Button Trigger */}
            <button
              onClick={() => navigate("/profile", { state: statePayload })}
              className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-inner select-none cursor-pointer transition transform hover:scale-105 active:scale-95 uppercase"
            >
              {username.charAt(0)}
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT CONTAINER ================= */}
      <main className="flex-grow p-4 sm:p-6 md:p-10 max-w-5xl mx-auto w-full lg:grid lg:grid-cols-3 lg:gap-8 items-start space-y-6 lg:space-y-0">
        {/* Left Side: Dynamic Interactive Month/Year Calendar Matrix Header */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Calendar View
              </h1>
              <p className="text-slate-500 font-medium text-sm mt-0.5">
                Track your habits safely across any month or year
              </p>
            </div>

            {/* Pagination Controls Wrapper */}
            <div className="flex items-center space-x-2 bg-white border border-slate-200 p-1.5 rounded-xl shadow-sm self-start sm:self-center">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-slate-50 text-slate-600 hover:text-slate-900 rounded-lg transition"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <span className="text-xs font-black text-slate-800 uppercase tracking-wide px-2 min-w-[120px] text-center">
                {monthNames[currentMonthIndex]} {currentYear}
              </span>

              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-slate-50 text-slate-600 hover:text-slate-900 rounded-lg transition"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Calendar Box Container Grid */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
            {/* Days of Week Row */}
            <div className="grid grid-cols-7 text-center text-[10px] sm:text-xs font-bold text-slate-400 tracking-wider uppercase mb-4">
              <span>Sun</span>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
            </div>

            {/* Generated Grid Days mapping setup */}
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {blankSpaces.map((_, index) => (
                <div
                  key={`blank-${index}`}
                  className="aspect-square bg-slate-50/40 rounded-xl border border-slate-100/30"
                ></div>
              ))}

              {daysArray.map((dayNum) => {
                // Highlight exact active calendar date only if current view year/month fits real live system dates
                const isRealToday =
                  dayNum === realDayNum &&
                  currentMonthIndex === realMonthNum &&
                  currentYear === realYearNum;

                return (
                  <div
                    key={dayNum}
                    className={`aspect-square flex flex-col items-center justify-center rounded-xl relative transition-all border ${
                      isRealToday
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100 font-bold"
                        : "bg-white border-slate-100 text-slate-700 font-semibold hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xs sm:text-sm">{dayNum}</span>

                    {/* Progress tracking indicator overlayed on active date item context */}
                    {isRealToday && totalActiveCount > 0 && (
                      <span className="text-[8px] sm:text-[9px] opacity-90 mt-0.5 font-bold px-1 bg-white/20 rounded">
                        {progressPercent}%
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side Column Panels: Interactive performance logs and active tracking metrics */}
        <div className="space-y-6">
          {/* Section Tracker Analytics Block Component */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"
                  />
                </svg>
                Status Panel
              </span>
              <h3 className="text-base font-black text-slate-900 mt-0.5">
                Today's Performance
              </h3>
            </div>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                  <svg
                    className="w-3.5 h-3.5 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Selected Date
                </span>
                <span className="text-xs font-black text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  {monthNames[currentMonthIndex].substring(0, 3)} {realDayNum},{" "}
                  {currentYear}
                </span>
              </div>

              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                  <svg
                    className="w-3.5 h-3.5 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Completed Habits
                </span>
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100 flex items-center gap-1">
                  {completedHabitsCount} Done /
                  <svg
                    className="w-3.5 h-3.5 text-orange-500 fill-orange-500 inline ml-0.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {highestStreak}d Max
                </span>
              </div>

              {/* Progress bar alignment row */}
              <div className="space-y-2 pt-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5 text-slate-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Progress Bar
                  </span>
                  <span className="text-indigo-600">
                    {progressPercent}% Achieved
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section Container Card displaying active choices */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-500 flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                Live Monitoring
              </span>
              <h3 className="text-base font-black text-slate-900 mt-0.5">
                Active Habits
              </h3>
            </div>

            <div className="space-y-2">
              {activeHabits.length > 0 ? (
                activeHabits.map((habit) => (
                  <div
                    key={habit.id}
                    className="flex items-center justify-between p-3 border border-slate-100 bg-white hover:border-slate-200 rounded-xl transition"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-2 h-2 rounded-full ${habit.completed ? "bg-emerald-500" : "bg-amber-400"}`}
                      />
                      <span className="text-xs font-bold text-slate-700">
                        {habit.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 flex items-center gap-0.5">
                      <svg
                        className="w-3 h-3 text-orange-500 fill-orange-500"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {habit.streak}d
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-xs font-semibold text-slate-400 text-center py-4">
                  No active habits tracking.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CalendarPage;
