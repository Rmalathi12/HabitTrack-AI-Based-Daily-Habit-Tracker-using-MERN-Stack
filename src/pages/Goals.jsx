import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { MOCKFORGE_API_URL } from "./data";

function Goals() {
  const navigate = useNavigate();

  // State hooks to manage component data and UI lifecycle
  const [goalsData, setGoalsData] = useState([]); // Stores the list of goals fetched from the API
  const [selectedCategories, setSelectedCategories] = useState([]); // Stores the IDs of user-selected cards
  const [loading, setLoading] = useState(true); // Tracks whether the data is still loading from the server

  // READ Operation: Fetch goals data from the live database using async/await
  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const response = await fetch(MOCKFORGE_API_URL);
        const data = await response.json();
        setGoalsData(Array.isArray(data) ? data : data.resources || []);
      } catch (err) {
        console.error("Error fetching data from MockForge:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, []);

  // Click Handler: Manages adding or removing card IDs from the selection list
  const handleCardClick = (categoryId) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== categoryId),
      );
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  // Navigation Handler: Validates choice and forwards user to the next step
  const handleContinue = () => {
    if (selectedCategories.length === 0) {
      alert("Please select at least one area to continue!");
      return;
    }
    navigate("/habits", { state: { selectedCategories } });
  };

  // UI UPGRADE: Full Screen Grid Skeleton Loader for premium loading experience
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between antialiased">
        <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between border-b border-slate-100 bg-white/40 backdrop-blur-md">
          <div className="h-5 w-24 bg-slate-200 animate-pulse rounded-lg"></div>
          <div className="h-2 w-12 bg-slate-200 animate-pulse rounded-full"></div>
        </header>

        <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 flex-grow flex flex-col justify-center py-8 sm:py-12">
          <div className="text-center mb-10 flex flex-col items-center">
            <div className="h-8 w-48 sm:w-64 bg-slate-200 animate-pulse rounded-xl mb-3"></div>
            <div className="h-4 w-64 sm:w-80 bg-slate-200 animate-pulse rounded-lg"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 w-full">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="p-7 rounded-2xl border border-slate-200/60 bg-white flex flex-col items-center justify-center text-center"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-100 animate-pulse mb-5"></div>
                <div className="h-4 w-28 bg-slate-200 animate-pulse rounded-lg"></div>
              </div>
            ))}
          </div>
        </main>

        <footer className="bg-white border-t border-slate-200/60 w-full py-4 sm:py-5 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto flex items-center justify-end space-x-4">
            <div className="h-11 w-20 bg-slate-100 animate-pulse rounded-xl"></div>
            <div className="h-11 w-28 bg-slate-100 animate-pulse rounded-xl"></div>
          </div>
        </footer>
      </div>
    );
  }

  // Render main layout once loading is complete
  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between antialiased">
      {/* Top Navbar */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 flex justify-end border-b border-slate-100 bg-white/40 backdrop-blur-md sticky top-0 z-50">
        {/* Step Indicator Bullets */}
        <div className="flex items-center space-x-1.5">
          <span className="w-8 h-2 rounded-full bg-slate-900 transition-all duration-300"></span>
          <span className="w-2 h-2 rounded-full bg-slate-200 transition-all duration-300"></span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 flex-grow flex flex-col justify-center py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2.5 sm:mb-3">
            Choose your Focus
          </h1>
          <p className="text-xs sm:text-base text-slate-500 max-w-md mx-auto leading-relaxed">
            What areas of your life do you want to improve? Select at least one
            area to continue.
          </p>
        </div>

        {/* Dynamic Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 w-full">
          {goalsData.map((card) => {
            const isSelected = selectedCategories.includes(card.id);

            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`group cursor-pointer p-6 sm:p-7 rounded-2xl border transition-all duration-300 relative flex flex-col items-center justify-center text-center select-none ${
                  isSelected
                    ? "border-slate-900 bg-white ring-1 ring-slate-900 shadow-xl shadow-slate-200/80 -translate-y-1"
                    : "border-slate-200/80 bg-white shadow-sm hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                {/* Visual indicator (SVG Checkmark) replaces custom text ticks */}
                <div
                  className={`absolute top-4 right-4 w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-200 ${isSelected ? "bg-slate-900 border-slate-900 scale-100" : "border-slate-200 bg-slate-50"}`}
                >
                  {isSelected && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>

                {/* Card Icon Container */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-4 sm:mb-5 bg-gradient-to-br transition-transform duration-300 group-hover:scale-105 ${card.bgGradient || "from-slate-100 to-slate-200"}`}
                >
                  {card.icon}
                </div>

                {/* Card Title */}
                <h3 className="text-xs sm:text-base font-bold text-slate-800 tracking-tight">
                  {card.title}
                </h3>
              </div>
            );
          })}
        </div>
      </main>

      {/* Sticky Bottom Action Footer */}
      <footer className="bg-white border-t border-slate-200/60 w-full py-4 sm:py-5 px-4 sm:px-6 sticky bottom-0 left-0 right-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-end space-x-3 sm:space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-bold rounded-xl text-slate-600 bg-slate-50 border border-slate-200/80 hover:bg-slate-100 transition duration-200 active:scale-[0.98]"
          >
            Back
          </button>
          <button
            onClick={handleContinue}
            disabled={selectedCategories.length === 0}
            className={`px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 flex items-center space-x-2 ${
              selectedCategories.length > 0
                ? "bg-slate-950 text-white hover:bg-slate-800 cursor-pointer shadow-lg active:scale-[0.98]"
                : "bg-slate-100 text-slate-400 cursor-not-allowed shadow-none"
            }`}
          >
            <span>Continue</span>
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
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
      </footer>
    </div>
  );
}

export default Goals;
