import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";

function Profile() {
  const navigate = useNavigate();
  const location = useLocation();

  // Grab the real-time data sent from the dashboard metrics safely
  const totalHabits = location.state?.totalHabitsCount || 0;
  const activeDays = location.state?.activeStreaks || 0;
  const completions = location.state?.completedCount || 0;

  // Form State initialized with local storage values (or design defaults)
  const [formData, setFormData] = useState({
    name: localStorage.getItem("username") || "Habit Tracker",
    email: localStorage.getItem("useremail") || "user@habittrack.app",
    bio: localStorage.getItem("userbio") || "",
  });

  const [isSaved, setIsSaved] = useState(false);

  // Compute first letter of username dynamically (fallback to 'U' if blank)
  const avatarLetter = formData.name.trim() ? formData.name.trim().charAt(0) : "U";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (isSaved) setIsSaved(false); // Clear notification banner if user modifies text again
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    // Persist changes across browser data states
    localStorage.setItem("username", formData.name);
    localStorage.setItem("useremail", formData.email);
    localStorage.setItem("userbio", formData.bio);
    
    setIsSaved(true);
    
    // Auto clear victory banner after brief focus window
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased font-sans">
      {/* Navigation Header */}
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
          <span className="font-black text-sm tracking-widest uppercase text-slate-400">User Profile</span>
        </div>
      </header>

      {/* Main Container Body */}
      <main className="flex-grow p-6 md:p-10 max-w-3xl mx-auto w-full space-y-8">
        
        {/* Core Member Information Header block */}
        <div className="flex items-center space-x-5 border-b border-slate-200/60 pb-6">
          {/* Dynamic Avatar Circle updating with the logged-in user's first character */}
          <div className="w-16 h-16 rounded-full bg-slate-950 text-white flex items-center justify-center font-black text-2xl shadow-md uppercase select-none">
            {avatarLetter}
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">{formData.name}</h1>
            <p className="text-sm font-medium text-slate-500">{formData.email}</p>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">
              Member since: June 2026
            </p>
          </div>
        </div>

        {/* Success Feedback Alert Block */}
        {isSaved && (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-sm text-emerald-800 font-bold transition-all animate-fade-in flex items-center space-x-2">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <span>Profile metrics updated successfully!</span>
          </div>
        )}

        {/* Dynamic Numerical Metrics Displays Block */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Activity Metrics</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm">
              <span className="text-xs font-bold text-slate-400 block mb-1">Total Habits Set</span>
              <span className="text-2xl font-black text-slate-900">{totalHabits}</span>
            </div>
            <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm">
              <span className="text-xs font-bold text-slate-400 block mb-1">Days Active</span>
              <span className="text-2xl font-black text-slate-900">{activeDays}</span>
            </div>
            <div className="bg-white border border-slate-200/70 p-5 rounded-2xl shadow-sm">
              <span className="text-xs font-bold text-slate-400 block mb-1">Completions Today</span>
              <span className="text-2xl font-black text-slate-900">{completions}</span>
            </div>
          </div>
        </div>

        {/* Interactive Editing Profile Form Fields */}
        <div className="bg-white border border-slate-200/70 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Edit Profile Settings</h2>
            <p className="text-xs text-slate-400 font-medium">Update your profile parameters across application engines.</p>
          </div>

          <form onSubmit={handleSaveChanges} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Name</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl font-medium text-sm text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white transition-all shadow-inner"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl font-medium text-sm text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white transition-all shadow-inner"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Bio <span className="text-slate-400 text-[10px] italic">(Optional)</span></label>
              <textarea 
                name="bio"
                rows="3"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Write a brief personal declaration statement..."
                className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl font-medium text-sm text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white transition-all shadow-inner resize-none"
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                className="w-full sm:w-auto px-6 py-3 text-xs font-bold bg-slate-950 hover:bg-slate-800 active:scale-[0.99] text-white rounded-xl shadow-sm transition-all tracking-wider uppercase"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

      </main>
    </div>
  );
}

export default Profile;