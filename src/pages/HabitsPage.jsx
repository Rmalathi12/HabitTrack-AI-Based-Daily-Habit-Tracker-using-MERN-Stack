import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { MOCKFORGE_API_URL } from './data';

function HabitsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedCategories = location.state?.selectedCategories || [];
  const [goalsData, setGoalsData] = useState([]);
  const [selectedHabits, setSelectedHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync content with backend resource tracking rules
  useEffect(() => {
    if (selectedCategories.length === 0) return;

    fetch(MOCKFORGE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        const cleanData = Array.isArray(data) ? data : data.resources || [];
        // Match the user chosen category routes accurately with data items from API
        const filtered = cleanData.filter(cat => selectedCategories.includes(cat.id));
        setGoalsData(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to parse database track metrics:", err);
        setLoading(false);
      });
  }, [selectedCategories]);

  // Keep selectedHabits tracking by unique ID for clean interactive checkbox toggles
  const handleHabitCheck = (habitId) => {
    if (selectedHabits.includes(habitId)) {
      setSelectedHabits(selectedHabits.filter((id) => id !== habitId));
    } else {
      setSelectedHabits([...selectedHabits, habitId]);
    }
  };

  // Map chosen internal tracking IDs to full name descriptive strings before routing
  const handleGetStarted = () => {
    if (selectedHabits.length === 0) {
      alert("Please select at least one habit to track!");
      return;
    }

    // Flattens lists and finds the matched text configurations inside your goalsData state structure
    const finalizedHabitNames = goalsData
      .flatMap((category) => category.habits || [])
      .filter((habit) => selectedHabits.includes(habit.id))
      .map((habit) => habit.text); // Extracts full strings: e.g. "Morning Exercise"

    // Routes over to dashboard, passing down the clean text values array
    navigate('/dashboard', { state: { selectedHabits: finalizedHabitNames } });
  };

  if (selectedCategories.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <p className="text-gray-600 mb-4 font-medium">No goals selected. Please choose your focus first.</p>
        <button onClick={() => navigate('/')} className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700">
          Go Back
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-medium animate-pulse">Loading habits from your tracking profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto flex flex-col justify-between">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Start with these habits</h1>
        <p className="text-gray-600">Based on your goals, we recommend these habits (select any you'd like to track)</p>
      </div>

      <div className="space-y-8 flex-grow">
        {goalsData.map((category) => (
          <div key={category.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            {/* Category Subheader */}
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-2xl p-2 bg-indigo-50 rounded-lg">{category.icon}</span>
              <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
            </div>

            {/* List of Nested Habit Child Objects */}
            <div className="space-y-3">
              {category.habits && category.habits.map((habit) => {
                const isChecked = selectedHabits.includes(habit.id);
                return (
                  <label
                    key={habit.id}
                    className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      isChecked ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-100 bg-gray-50 hover:border-gray-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleHabitCheck(habit.id)}
                      className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mr-4"
                    />
                    <span className={`font-medium ${isChecked ? 'text-indigo-900 font-semibold' : 'text-gray-700'}`}>
                      {habit.text}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between mt-10 border-t border-gray-200 pt-6">
        <button onClick={() => navigate('/goals')} className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-semibold bg-white hover:bg-gray-50 transition">
          Back
        </button>
        <button onClick={handleGetStarted} className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 shadow-md transition">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default HabitsPage;