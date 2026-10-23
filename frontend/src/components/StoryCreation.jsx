import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { startStory } from "../api";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const StoryCreation = () => {
  const navigate = useNavigate();
  const query = useQuery();
  const genre = query.get("genre") || "fantasy";

  const [title, setTitle] = useState("");
  const [seed, setSeed] = useState("");
  const [loading, setLoading] = useState(false);

  const generateStory = async () => {
    if (!title.trim()) {
      alert("Please enter a story title!");
      return;
    }

    setLoading(true);

    try {
      const data = await startStory({
        genre,
        title,
        seed_prompt: seed,
      });

      console.log("BACKEND RESPONSE:", data);

      navigate("/story-display", {
        state: {
          sessionId: data.session_id,
          storyText: data.story_text,
          choices: data.choices,
          title,
          genre,
        },
      });
    } catch (error) {
      console.error("BACKEND ERROR:", error.message);
      alert("Something went wrong while generating the story.");
    }

    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-start justify-center p-6 bg-cover bg-center relative"
      style={{ backgroundImage: "url('/story-bg.jpg')" }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-xl hover:bg-gray-100 transition transform hover:scale-105"
      >
        Back
      </button>

      <div className="w-full max-w-lg mt-12">
        <h1 className="text-4xl font-extrabold text-center text-white drop-shadow-md mb-3">
          Create Your {genre.charAt(0).toUpperCase() + genre.slice(1)} Story
        </h1>
        <p className="text-center text-white/90 mb-8">
          Enter title and prompt, then watch magic happen ✨
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          <label className="block font-semibold text-gray-700 mb-2" htmlFor="story-title">
            ✦ Story Title
          </label>
          <input
            id="story-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoComplete="off"
            placeholder="Once upon a time..."
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 outline-none mb-6"
          />

          <label className="block font-semibold text-gray-700 mb-2" htmlFor="seed-prompt">
            ✦ Seed Prompt <span className="text-sm text-gray-500">(optional)</span>
          </label>
          <textarea
            id="seed-prompt"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="Add context..."
            className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 outline-none min-h-[80px] mb-6"
          />

          <button
            onClick={generateStory}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-400 to-purple-600 text-white font-semibold py-3 rounded-xl shadow-md hover:scale-[1.03] transition-transform disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Story with AI"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoryCreation;
