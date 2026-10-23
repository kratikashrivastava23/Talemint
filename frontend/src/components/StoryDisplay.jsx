import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { continueStory } from "../api";

const StoryDisplay = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state;

  // 🛑 Guard 1: Direct access / refresh
  if (!state) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl font-bold text-white">
        No story found. Please go back and generate a story.
      </div>
    );
  }

  // ✅ Initial data from /start
  const { title, genre, storyText, choices, sessionId } = state;

  // 🛑 Guard 2: Missing story
  if (!storyText) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl font-bold text-white">
        Story text missing. Please generate the story again.
      </div>
    );
  }

  // 🔁 Local state for interactive updates
  const [currentStory, setCurrentStory] = useState(storyText);
  const [currentChoices, setCurrentChoices] = useState(choices || []);
  const [loading, setLoading] = useState(false);

  // ▶️ Continue story when a choice is clicked
  const handleChoice = async (index) => {
    setLoading(true);

    try {
      const data = await continueStory({
        session_id: sessionId,
        choice_idx: index,
      });

      setCurrentStory(data.story_text);
      setCurrentChoices(data.choices);
    } catch (error) {
      console.error("CONTINUE ERROR:", error.message);
      alert("Failed to continue the story.");
    }

    setLoading(false);
  };

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center p-10"
      style={{ backgroundImage: "url('/story-bg.jpg')" }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-xl hover:bg-gray-100 transition transform hover:scale-105"
      >
        Back to Create
      </button>

      {/* Header */}
      <div className="text-center mb-12 mt-10">
        <h1 className="text-4xl font-extrabold text-white drop-shadow-md">
          {title}
        </h1>

        <div className="w-40 h-[4px] bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full shadow-md"></div>

        <p className="text-xl text-purple-100 mt-6 tracking-wide font-medium drop-shadow-md">
          🌟 A {genre.charAt(0).toUpperCase() + genre.slice(1)} Story 🌟
        </p>
      </div>

      {/* Story Card */}
      <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-purple-200">
        <div className="whitespace-pre-line text-gray-800 text-lg leading-relaxed">
          {currentStory}
        </div>
      </div>

      {/* Choices */}
      {currentChoices.length > 0 && (
        <div className="max-w-3xl mx-auto mt-8 space-y-4">
          {currentChoices.map((choice, index) => (
            <button
              key={index}
              onClick={() => handleChoice(index)}
              disabled={loading}
              className="w-full px-6 py-4 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition disabled:opacity-50"
            >
              {choice}
            </button>
          ))}
        </div>
      )}

      {/* Loading Indicator */}
      {loading && (
        <p className="text-center text-white mt-6 italic">
          Continuing the story...
        </p>
      )}
    </div>
  );
};

export default StoryDisplay;
