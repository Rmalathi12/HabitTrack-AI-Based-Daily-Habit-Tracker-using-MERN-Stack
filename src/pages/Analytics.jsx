import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";

function Analytics() {
  const location = useLocation();
  const navigate = useNavigate();

  // Pick up dynamic variables sent over from other pages
  const dashboardData = location.state || {
    totalHabitsCount: 3,
    completedCount: 0,
    activeStreaks: 0,
    initialHabits: [
      "Morning Exercise",
      "Drink 8 glasses of water",
      "Read 20 Books",
    ],
    completedToday: [],
  };

  // State hook for controlling standard timeframe context metrics (Week, Month, Year)
  const [timeframe, setTimeframe] = useState("week");

  // Local calculation configurations based on time parameters selected
  const getCompletionStats = () => {
    let scalar = 7; // default for week
    if (timeframe === "month") scalar = 30;
    if (timeframe === "year") scalar = 365;

    // Calculate completion rate based on what's done out of total active habits
    const currentRate =
      dashboardData.totalHabitsCount > 0
        ? Math.round(
            (dashboardData.completedCount / dashboardData.totalHabitsCount) *
              100,
          )
        : 0;

    return {
      ratePercentage: currentRate,
      // Fixed string mapping format requested: e.g. "3 of 7", "3 of 30", "3 of 365"
      textString: `${dashboardData.totalHabitsCount} of ${scalar}`,
    };
  };

  const stats = getCompletionStats();

  const generateSmartRecommendations = () => {
    const list = [];
    if (dashboardData.completedCount === 0) {
      list.push(
        "Try a micro-trigger: 'When I pour my morning coffee, I will open my book to page 1.'",
      );
      list.push(
        "Schedule a 5-minute wind-down routine inside your calendar app to build tracking triggers.",
      );
    } else {
      list.push(
        "High density streak detected! Try anchoring a new 'Meditation Habit' immediately after your most consistent habit.",
      );
    }
    return list;
  };

  const username = localStorage.getItem("username") || "User";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      {/* ================= TOP NAVIGATION BAR ================= */}
      <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left Side Group: Logo and Back Button */}
          <div className="flex items-center space-x-6">
            <div
              className="flex items-center space-x-2.5 text-slate-900 cursor-pointer"
              onClick={() => navigate("/dashboard", { state: dashboardData })}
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
              <span className="font-black text-lg tracking-tight ">
                HabitTrack
              </span>
            </div>
          </div>

          <nav className="hidden sm:flex items-center space-x-1">
            <button
              onClick={() => navigate("/dashboard", { state: dashboardData })}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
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
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-bold bg-slate-950 text-white rounded-xl transition shadow-sm">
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
                  d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Analytics</span>
            </button>
            <button
              onClick={() => navigate("/calendar", { state: dashboardData })}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Calendar</span>
            </button>
          </nav>

          {/* Right Profile Controls */}
          <div className="flex items-center space-x-3 pl-4 border-l border-slate-100">
            <button
              onClick={() => navigate("/profile", { state: dashboardData })}
              className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-inner select-none cursor-pointer transition transform hover:scale-105 active:scale-95 uppercase"
            >
              {username.charAt(0)}
            </button>
            <button
              onClick={() => navigate("/settings", { state: dashboardData })}
              className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-200"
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
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT WRAPPER ================= */}
      <main className="flex-grow p-6 md:p-10 max-w-5xl mx-auto w-full space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/60 pb-5 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Analytics & Insights
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-1">
              Visualize your habit trends and progress over time
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-1 rounded-xl shadow-sm flex space-x-1 self-start sm:self-center">
            {["week", "month", "year"].map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-4 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider transition ${timeframe === t ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* ================= FOUR STATISTICAL INFO BOXES ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-indigo-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Completion Rate
            </span>
            <div className="mt-4">
              <div className="text-3xl font-black text-slate-900">
                {stats.ratePercentage}%
              </div>
              <p className="text-xs font-semibold text-slate-400 mt-1">
                ({stats.textString})
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-orange-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Avg Streak per Habit
            </span>
            <div className="mt-4">
              <div className="text-3xl font-black text-slate-900">
                {dashboardData.completedCount > 0
                  ? (
                      dashboardData.activeStreaks /
                      dashboardData.totalHabitsCount
                    ).toFixed(1)
                  : 0}{" "}
                Days
              </div>
              <p className="text-xs font-semibold text-slate-400 mt-1">
                Consistency metrics tracking
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-emerald-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
              Most Consistent
            </span>
            <div className="mt-4">
              <div className="text-base font-bold text-slate-900 truncate">
                {dashboardData.completedCount > 0
                  ? dashboardData.initialHabits[0]
                  : "None Yet"}
              </div>
              <p className="text-xs font-semibold text-slate-400 mt-1">
                Top performing asset
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              Active Habits
            </span>
            <div className="mt-4">
              <div className="text-3xl font-black text-slate-900">
                {dashboardData.totalHabitsCount} Tracking
              </div>
              <p className="text-xs font-semibold text-slate-400 mt-1">
                Total active workload
              </p>
            </div>
          </div>
        </div>

        {/* ================= CHARTS SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Completion Over Time
              </h3>
              <p className="text-xs text-slate-400">
                X-Axis: Days | Y-Axis: Numbers
              </p>
            </div>
            <div className="w-full h-48 bg-slate-50 rounded-xl border border-dashed border-slate-200 p-2 relative flex items-end justify-between">
              <svg
                className="w-full h-full"
                viewBox="0 0 300 100"
                preserveAspectRatio="none"
              >
                <polyline
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="3"
                  points="0,95 50,80 100,60 150,85 200,40 250,20 300,5"
                />
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                  points="0,90 50,75 100,55 150,80 200,35 250,15 300,2"
                />
              </svg>
              <div className="absolute top-2 right-2 flex space-x-3 text-[10px] font-bold">
                <span className="text-indigo-600 flex items-center gap-1">
                  ● Completed Habits
                </span>
                <span className="text-emerald-500 flex items-center gap-1">
                  -- Completion Rate
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Habit Comparison
              </h3>
              <p className="text-xs text-slate-400">
                Visual performance array benchmarked locally
              </p>
            </div>
            <div className="w-full h-48 bg-slate-50 rounded-xl border border-dashed border-slate-200 p-4 flex flex-col justify-around">
              {dashboardData.initialHabits.map((habit, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-slate-600">
                    <span className="truncate max-w-[180px]">{habit}</span>
                    <span>
                      {dashboardData.completedCount > 0 ? "75%" : "0%"}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-900 rounded-full transition-all duration-500"
                      style={{
                        width: dashboardData.completedCount > 0 ? "75%" : "0%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= AI ANALYSIS & RECOMMENDATIONS ================= */}
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-md space-y-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/10 text-amber-400 rounded-xl">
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
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight">
                AI Analysis & Insights
              </h2>
              <p className="text-xs text-white/60">
                Receive personalized insights about your habits via basic Web
                API logic processing
              </p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
            <p className="text-sm font-medium text-white/90 leading-relaxed">
              Building new habits takes time. Your {stats.ratePercentage}% rate
              is a starting point. Try focusing on 1-2 key habits first.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              Smart Recommendations
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {generateSmartRecommendations().map((rec, index) => (
                <div
                  key={index}
                  className="bg-white/5 p-3 rounded-xl border border-white/5 text-xs text-white/80 font-medium"
                >
                  {rec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Analytics;
