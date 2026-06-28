import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router"; 

export default function HomePage() {
  // 1. STATE: Stores the text typed by the user in the input field
  const [inputValue, setInputValue] = useState("");
  
  // 2. ROUTING: Hook used to programmatically redirect the user to another page
  const navigate = useNavigate();

  // 3. EVENT HANDLER: Updates the state variable whenever the user types in the input box
  function handleInputChange(event) {
    setInputValue(event.target.value);
  }

  // 4. FORM SUBMISSION: Handles what happens when the user clicks 'Continue' or presses 'Enter'
  function handleSubmit(event) {
    event.preventDefault(); // Prevents the default browser page reload behavior
    
    // Checks if the input is not just empty spaces before redirecting
    if (inputValue.trim()) {
      // PERSIST USERNAME: Store the logged-in name globally across app files
      localStorage.setItem("username", inputValue.trim());
      
      navigate("/goals"); // Sends the user to the /goals route
    }
  }

  return (
    // Outer Container: Responsive min-height, centering, and a subtle modern background pattern for larger screens
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] text-slate-800 flex flex-col justify-center items-center px-4 py-8 antialiased">
      
      {/* Header/Hero Section */}
      <div className="text-center w-full max-w-md mb-6 sm:mb-8 flex flex-col items-center">
        
        {/* Modern AI/Sparkle Glow Icon */}
        <div className="mb-4 p-3 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-2xl border border-indigo-100 shadow-sm transition-transform duration-300 hover:scale-105">
          <svg 
            className="w-7 h-7 sm:w-8 sm:h-8 text-indigo-600" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M9.813 15.904L9 21l-.813-5.096L3 15l5.096-.813L9 9l.813 5.096L15 15l-5.187.904zM19.047 5.51L19 7.5l-.047-1.99L17 5.5l1.953-.047L19 3.5l.047 1.953L21 5.5l-1.953.01z"
            />
          </svg>
        </div>

        {/* Responsive Typography */}
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent sm:text-5xl">
          HabitTrack
        </h1>
        
        {/* App Subtitle */}
        <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-500 max-w-sm sm:max-w-none leading-relaxed">
          Your AI-powered companion for building lasting habits and achieving your goals.
        </p>
      </div>

      {/* Interactive Card Section */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
          
          {/* Input field wrapper */}
          <div className="space-y-2">
            <label 
              htmlFor="userInput" 
              className="block text-base sm:text-lg font-medium text-slate-700"
            >
              What should we call you?
            </label>
            <div className="relative">
              {/* User Avatar SVG Icon */}
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Enter your name"
                name="name"
                id="userInput"
                required
                className="w-full pl-11 pr-4 py-2.5 sm:py-3 text-sm sm:text-base rounded-xl border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 ease-in-out bg-slate-50/50"
              />
            </div>
          </div>

          {/* Submission Button */}
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-full flex justify-center items-center gap-2 px-5 py-2.5 sm:py-3 border border-transparent text-sm sm:text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md shadow-indigo-100"
          >
            Continue
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}