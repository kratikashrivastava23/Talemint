import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div
  className="min-h-screen px-6 py-10 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/landing-bg.jpg')" }}
>
      {/* Floating Decorative Emojis */}
      <div className="absolute top-10 left-20 text-white/70 text-4xl animate-pulse">
        ✨
      </div>
      <div className="absolute bottom-16 left-10 text-white/70 text-5xl animate-bounce">
        🌟
      </div>
      <div className="absolute bottom-20 right-20 text-white/70 text-5xl animate-bounce">
        🌟
      </div>
      <div className="absolute top-10 right-20 text-white/70 text-4xl animate-pulse">
        ✨
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center text-center px-5">

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
          Welcome to the World of <br /> Stories
        </h1>

        <p className="text-lg text-white/90 mb-10 max-w-xl">
          Where you write your dream story and bring your imagination to life.
        </p>

        <button
          onClick={() => navigate("/genre")}
          className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-xl 
          hover:bg-gray-100 transition transform hover:scale-105"
        >
          Welcome
        </button>

      </div>
    </div>
  );
};

export default Welcome;