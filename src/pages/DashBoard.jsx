import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // Load username from localStorage
  const [username, setUsername] = useState(() => {
    return localStorage.getItem("username") || "User";
  });

  // Keep username in sync
  useEffect(() => {
    const handleStorageChange = () => {
      setUsername(localStorage.getItem("username") || "User");
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Persistent shared persistence strategy via LocalStorage for active loop tracking
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("dashboard_habits");
    if (saved) return JSON.parse(saved);
    
    // Fallback default setup mapped to object layouts
    return [
      { name: "Morning Exercise", frequency: "Daily", time: "07:00", color: "indigo" },
      { name: "Drink 8 glasses of water", frequency: "Daily", time: "09:00", color: "blue" },
      { name: "Read 20 Books", frequency: "Daily", time: "21:00", color: "purple" },
    ];
  });

  // Keep state matching router parameters if custom redirects occur
  useEffect(() => {
    if (location.state?.selectedHabits) {
      const formatted = location.state.selectedHabits.map(h => 
        typeof h === "string" ? { name: h, frequency: "Daily", time: "08:00", color: "indigo" } : h
      );
      setHabits(formatted);
      localStorage.setItem("dashboard_habits", JSON.stringify(formatted));
    }
  }, [location.state]);

  const [completedToday, setCompletedToday] = useState([]);
  const [aiTip, setAiTip] = useState(
    "Small actions repeated daily yield monumental changes over time. Hydrate early and set up structural triggers!"
  );

  const totalHabitsCount = habits.length;
  const completedCount = completedToday.length;
  const activeStreaks = completedCount; 

  // AI Recommendation Engine
  useEffect(() => {
    if (completedCount === 0) {
      setAiTip("Starting small is the key to mastery. Try finishing just 1 habit before midday to jumpstart momentum!");
    } else if (completedCount === totalHabitsCount) {
      setAiTip("Phenomenal work! Perfect streak attained today. Consider adding a mini-habit expansion to challenge yourself tomorrow.");
    } else {
      setAiTip(`You are at ${Math.round((completedCount / totalHabitsCount) * 100)}% completion today. Consistent execution builds permanent neurons!`);
    }
  }, [completedCount, totalHabitsCount]);

  const toggleHabitComplete = (habitName) => {
    if (completedToday.includes(habitName)) {
      setCompletedToday(completedToday.filter((h) => h !== habitName));
    } else {
      setCompletedToday([...completedToday, habitName]);
    }
  };

  const achievements = [];
  if (completedCount === totalHabitsCount && totalHabitsCount > 0) {
    achievements.push({
      id: "perfect_day",
      title: "Perfect Day Unlocked",
      desc: `Completed all ${completedCount}/${totalHabitsCount} habits!`,
      variant: "success",
    });
  }

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      {/* ================= TOP NAVIGATION BAR ================= */}
      <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5 text-slate-900">
            <div className="p-2 bg-slate-950 text-white rounded-xl shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <span className="font-black text-lg tracking-tight">HabitTrack</span>
          </div>

          <nav className="hidden sm:flex items-center space-x-1">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-bold bg-slate-950 text-white rounded-xl transition shadow-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
              </svg>
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => navigate("/analytics", { state: { totalHabitsCount, completedCount, activeStreaks, initialHabits: habits.map(h => h.name) } })}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Analytics</span>
            </button>

            <button
              onClick={() => navigate("/calendar", { state: { currentHabits: habits.map((h) => ({ name: h.name, completed: completedToday.includes(h.name) })) } })}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Calendar</span>
            </button>
          </nav>

          <div className="flex items-center space-x-3 pl-4 border-l border-slate-100">
            <button
              onClick={() => navigate("/profile", { state: { totalHabitsCount, activeStreaks, completedCount } })}
              className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-inner select-none cursor-pointer transition transform hover:scale-105 active:scale-95 uppercase"
            >
              {username.charAt(0)}
            </button>
            <button onClick={() => navigate("/settings")} className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN DASHBOARD BODY CONTENT ================= */}
      <main className="flex-grow p-4 sm:p-6 md:p-10 max-w-5xl mx-auto w-full space-y-6 sm:space-y-8">
        <div className="border-b border-slate-200/60 pb-5">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Welcome back, {username}!</h1>
          <p className="text-xs sm:text-sm font-medium text-slate-400 mt-1 uppercase tracking-wider">{formattedDate}</p>
        </div>

        {/* AI Powered Daily Tip Block */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50/60 border border-amber-100/80 p-5 rounded-2xl flex items-start space-x-4 shadow-sm">
          <div className="p-2 bg-amber-500/10 text-amber-600 rounded-xl">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-1">Daily Tip (AI-Generated)</h4>
            <p className="text-sm text-amber-800/90 leading-relaxed font-medium">{aiTip}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <div className="bg-white border border-slate-200/70 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Progress</span>
            <div className="mt-4 flex items-baseline space-x-1.5">
              <span className="text-3xl font-black text-slate-900">{completedCount}</span>
              <span className="text-slate-400 font-bold text-lg">/</span>
              <span className="text-slate-500 font-bold text-lg">{totalHabitsCount}</span>
              <span className="text-xs text-slate-400 font-medium ml-1">completed</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200/70 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Active Streaks</span>
            <div className="mt-4 flex items-center space-x-2">
              <span className="text-3xl font-black text-slate-900">{activeStreaks}</span>
              <div className="flex items-center space-x-1 text-amber-600 bg-amber-50 border border-amber-100 rounded-lg px-2 py-0.5 text-xs font-bold">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>{activeStreaks === 1 ? "day active" : "days active"}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200/70 p-5 sm:p-6 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Achievements</span>
            <div className="mt-3 space-y-2 max-h-[72px] overflow-y-auto pr-1">
              {achievements.length > 0 ? (
                achievements.map((ach) => (
                  <div key={ach.id} className="flex items-center space-x-2">
                    <div className="p-1 border rounded-lg shrink-0 text-emerald-600 bg-emerald-50 border-emerald-100">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138" />
                      </svg>
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-extrabold text-slate-800">{ach.title}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{ach.desc}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-xs font-semibold text-slate-400 py-1">Finish habits to unlock</div>
              )}
            </div>
          </div>
        </div>

        {/* Habit Trackers List Header Header Container */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Today's Habits</h2>
            
            {/* INJECTED +ADD HABIT TRIGGER BUTTON CONTROL */}
            <button
              onClick={() => navigate("/add-habit")}
              className="flex items-center space-x-1.5 px-3.5 py-2 text-xs font-bold bg-indigo-600 text-white rounded-xl shadow-sm shadow-indigo-100 hover:bg-indigo-700 transition"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Habit</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {habits.map((habit, index) => {
              const isDone = completedToday.includes(habit.name);
              
              // Select color badges dynamically mapping to tailwind borders
              const borderStyles = {
                indigo: "border-indigo-500/30",
                blue: "border-blue-500/30",
                purple: "border-purple-500/30",
                emerald: "border-emerald-500/30",
                amber: "border-amber-500/30",
                rose: "border-rose-500/30"
              };
              const selectedBorder = borderStyles[habit.color] || "border-slate-200/80";

              return (
                <div
                  key={index}
                  onClick={() => toggleHabitComplete(habit.name)}
                  className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer select-none transition-all duration-200 ${
                    isDone
                      ? "bg-slate-900 border-slate-900 shadow-md translate-x-0.5"
                      : `bg-white ${selectedBorder} hover:border-slate-300 shadow-sm`
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${isDone ? "bg-white text-slate-950 scale-105" : "border-slate-300 bg-white"}`}>
                      {isDone && (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>

                    <div className="flex flex-col">
                      <span className={`text-sm font-bold tracking-tight transition-all ${isDone ? "text-white/80 line-through" : "text-slate-700"}`}>
                        {habit.name}
                      </span>
                      {habit.time && !isDone && (
                        <span className="text-[10px] font-semibold text-slate-400 mt-0.5 flex items-center gap-0.5">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {habit.time} ({habit.frequency})
                        </span>
                      )}
                    </div>
                  </div>

                  <span className={`text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider ${isDone ? "bg-white/10 text-white" : "bg-slate-100 text-slate-400"}`}>
                    {isDone ? "Done" : "Pending"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;