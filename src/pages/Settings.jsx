// Settings.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router";

function Settings() {
  const navigate = useNavigate();

  // Active Category tabs selection state ("notifications", "ai", "account", "privacy")
  const [activeCategory, setActiveCategory] = useState("notifications");

  // State state architecture covering all sub-category variables
  const [preferences, setPreferences] = useState({
    // Notification Preferences
    enableNotifications: true,
    dailyReminders: true,
    streakAlerts: false,
    
    // AI Tools Preferences
    aiInsights: true,
    smartRecommendations: true,
  });

  // Dynamic state handler for basic true/false boolean switches
  const handleToggle = (key) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Handles destroying data arrays out of storage when clearing profile
  const handleClearAllData = () => {
    const confirmDeletion = window.confirm(
      "Are you absolutely sure you want to clear everything? This will permanently wipe your username, habits, progress logs, and settings from this browser."
    );
    
    if (confirmDeletion) {
      localStorage.clear();
      // Reset local state variables to baseline conditions
      setPreferences({
        enableNotifications: true,
        dailyReminders: true,
        streakAlerts: false,
        aiInsights: true,
        smartRecommendations: true,
      });
      alert("All local profile metrics and data configurations have been wiped successfully.");
      navigate("/"); // Redirect back out to index landing point
    }
  };

  // Dummy placeholder function mimicking data backup delivery transformations
  const handleExportData = () => {
    const profileData = {
      username: localStorage.getItem("username") || "Guest",
      preferences: preferences,
      exportedAt: new Date().toISOString(),
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(profileData));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "habittrack_backup.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      {/* ================= HEADER CONTROL PANEL ================= */}
      <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-sm">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Dashboard</span>
          </button>
          <span className="font-black text-sm tracking-widest uppercase text-slate-400">Preferences</span>
        </div>
      </header>

      {/* ================= MAIN CONTAINER BODY ================= */}
      <main className="flex-grow p-6 md:p-10 max-w-3xl mx-auto w-full space-y-8">
        
        {/* Title Block Section */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Settings</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Manage your preferences and account settings
          </p>
        </div>

        {/* ================= 4 BOX CATEGORY NAVIGATION TILES ================= */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          
          {/* 1. Notifications Tile */}
          <div
            onClick={() => setActiveCategory("notifications")}
            className={`p-4 rounded-2xl border cursor-pointer select-none flex flex-col justify-between transition-all duration-200 shadow-sm ${
              activeCategory === "notifications"
                ? "bg-slate-900 border-slate-900 shadow-md text-white scale-[1.02]"
                : "bg-white border-slate-200/80 hover:border-slate-300 text-slate-700"
            }`}
          >
            <svg className={`w-5 h-5 ${activeCategory === "notifications" ? "text-white" : "text-slate-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="text-xs font-black tracking-tight mt-6 block">Notifications</span>
          </div>

          {/* 2. AI Settings Tile */}
          <div
            onClick={() => setActiveCategory("ai")}
            className={`p-4 rounded-2xl border cursor-pointer select-none flex flex-col justify-between transition-all duration-200 shadow-sm ${
              activeCategory === "ai"
                ? "bg-slate-900 border-slate-900 shadow-md text-white scale-[1.02]"
                : "bg-white border-slate-200/80 hover:border-slate-300 text-slate-700"
            }`}
          >
            <svg className={`w-5 h-5 ${activeCategory === "ai" ? "text-white" : "text-slate-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span className="text-xs font-black tracking-tight mt-6 block">AI Tools</span>
          </div>

          {/* 3. Account Settings Tile */}
          <div
            onClick={() => setActiveCategory("account")}
            className={`p-4 rounded-2xl border cursor-pointer select-none flex flex-col justify-between transition-all duration-200 shadow-sm ${
              activeCategory === "account"
                ? "bg-slate-900 border-slate-900 shadow-md text-white scale-[1.02]"
                : "bg-white border-slate-200/80 hover:border-slate-300 text-slate-700"
            }`}
          >
            <svg className={`w-5 h-5 ${activeCategory === "account" ? "text-white" : "text-slate-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs font-black tracking-tight mt-6 block">Account</span>
          </div>

          {/* 4. Privacy Settings Tile */}
          <div
            onClick={() => setActiveCategory("privacy")}
            className={`p-4 rounded-2xl border cursor-pointer select-none flex flex-col justify-between transition-all duration-200 shadow-sm ${
              activeCategory === "privacy"
                ? "bg-slate-900 border-slate-900 shadow-md text-white scale-[1.02]"
                : "bg-white border-slate-200/80 hover:border-slate-300 text-slate-700"
            }`}
          >
            <svg className={`w-5 h-5 ${activeCategory === "privacy" ? "text-white" : "text-slate-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span className="text-xs font-black tracking-tight mt-6 block">Privacy</span>
          </div>

        </div>

        {/* ================= SETTINGS CONTROLS DYNAMIC BOX CONTENT ================= */}
        <div className="bg-white border border-slate-200/70 rounded-2xl p-6 shadow-sm">
          
          {/* CATEGORY VIEW: NOTIFICATIONS */}
          {activeCategory === "notifications" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Notification Channels</h2>
                <p className="text-xs text-slate-400 font-medium">Fine tune how system alerts prompt your schedule hooks.</p>
              </div>

              <div className="divide-y divide-slate-100">
                <div className="flex items-center justify-between py-4 first:pt-0">
                  <div className="pr-4">
                    <label className="text-sm font-bold text-slate-800 block">Enable Notifications</label>
                    <span className="text-xs text-slate-400 font-medium">Receive notifications for habit reminders and updates</span>
                  </div>
                  <button
                    onClick={() => handleToggle("enableNotifications")}
                    className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 ${preferences.enableNotifications ? "bg-slate-900" : "bg-slate-200"}`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${preferences.enableNotifications ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="pr-4">
                    <label className="text-sm font-bold text-slate-800 block">Daily Reminders</label>
                    <span className="text-xs text-slate-400 font-medium">Get reminded about your daily habits</span>
                  </div>
                  <button
                    onClick={() => handleToggle("dailyReminders")}
                    className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 ${preferences.dailyReminders ? "bg-slate-900" : "bg-slate-200"}`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${preferences.dailyReminders ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 last:pb-0">
                  <div className="pr-4">
                    <label className="text-sm font-bold text-slate-800 block">Streak Alerts</label>
                    <span className="text-xs text-slate-400 font-medium">Get notified when you're about to lose a streak</span>
                  </div>
                  <button
                    onClick={() => handleToggle("streakAlerts")}
                    className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 ${preferences.streakAlerts ? "bg-slate-900" : "bg-slate-200"}`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${preferences.streakAlerts ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CATEGORY VIEW: AI TOOLS */}
          {activeCategory === "ai" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">AI Options</h2>
                <p className="text-xs text-slate-400 font-medium">Configure rules governing natural language generation models.</p>
              </div>

              <div className="divide-y divide-slate-100">
                <div className="flex items-center justify-between py-4 first:pt-0">
                  <div className="pr-4">
                    <label className="text-sm font-bold text-slate-800 block">AI insights</label>
                    <span className="text-xs text-slate-400 font-medium">Receive personalized insights about your habits</span>
                  </div>
                  <button
                    onClick={() => handleToggle("aiInsights")}
                    className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 ${preferences.aiInsights ? "bg-slate-900" : "bg-slate-200"}`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${preferences.aiInsights ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 last:pb-0">
                  <div className="pr-4">
                    <label className="text-sm font-bold text-slate-800 block">Smart Recommendations</label>
                    <span className="text-xs text-slate-400 font-medium">Get AI-powered suggestions for new habits</span>
                  </div>
                  <button
                    onClick={() => handleToggle("smartRecommendations")}
                    className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 ${preferences.smartRecommendations ? "bg-slate-900" : "bg-slate-200"}`}
                  >
                    <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-all duration-300 ${preferences.smartRecommendations ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 mt-2">
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  HabitTrack uses AI to analyze your patterns and provide personalized recommendations. All analysis happens locally in your browser.
                </p>
              </div>
            </div>
          )}

          {/* CATEGORY VIEW: ACCOUNT */}
          {activeCategory === "account" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Account Information</h2>
                <p className="text-xs text-slate-400 font-medium">Manage your account details and preferences</p>
              </div>

              {/* Edit Profile Entry Link */}
              <div className="flex items-center justify-between py-2">
                <div>
                  <span className="text-sm font-bold text-slate-800 block">Edit Profile</span>
                  <span className="text-xs text-slate-400 font-medium">Modify display handles and authentication setups</span>
                </div>
                <button className="px-4 py-2 text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl transition">
                  Edit Profile
                </button>
              </div>

              {/* Data Management Infrastructure Blocks */}
              <div className="border-t border-slate-100 pt-5 space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Data Management</h3>
                  <p className="text-xs text-slate-400 font-medium">Export or clear your habit tracking data</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  {/* Export Button Action */}
                  <button 
                    onClick={handleExportData}
                    className="flex-1 flex items-center justify-center space-x-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition shadow-sm"
                  >
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    <span>Export Data</span>
                  </button>

                  {/* Wipe All Data Action */}
                  <button
                    onClick={handleClearAllData}
                    className="flex-1 flex items-center justify-center space-x-2 border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 py-2.5 rounded-xl text-xs font-bold transition"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span>Clear All Data</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CATEGORY VIEW: PRIVACY */}
          {activeCategory === "privacy" && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-base font-extrabold text-slate-900 tracking-tight">Security & Safeguards</h2>
                <p className="text-xs text-slate-400 font-medium">Control access footprints and encryption constraints.</p>
              </div>

              <div className="space-y-5 text-slate-600">
                {/* 1. Data Storage Block */}
                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-1">Data Storage</h3>
                  <p className="text-xs leading-relaxed font-medium text-slate-500">
                    All your data is stored locally in your browser. We don't collect or store any personal information on external servers. Your habits, progress, and insights remain completely private on your device.
                  </p>
                </div>

                {/* 2. Analytics Block */}
                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-1">Analytics</h3>
                  <p className="text-xs leading-relaxed font-medium text-slate-500">
                    HabitTrack uses local AI processing to generate insights. No data is sent to external services for analysis.
                  </p>
                </div>

                {/* 3. Data Protection Block */}
                <div>
                  <h3 className="text-sm font-bold text-slate-800 mb-1">Data Protection</h3>
                  <p className="text-xs leading-relaxed font-medium text-slate-500">
                    We recommend regularly exporting your data as a backup. Clear your browser data will remove all your habits and progress.
                  </p>
                </div>

                {/* Warning Flash Box Banner */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 mt-4">
                  <span className="text-base leading-none select-none">⚠️</span>
                  <p className="text-xs font-bold text-amber-800 leading-relaxed">
                    Important: Clearing browser cache or cookies will delete all your data.
                  </p>
                </div>
              </div>
            </div>
          )}
          
        </div>
      </main>
    </div>
  );
}

export default Settings;