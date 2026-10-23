import React from "react";
import { useNavigate } from "react-router-dom";
import { Wand2, Laugh, Heart, Zap, Eye } from "lucide-react";

const Genre = () => {
  const navigate = useNavigate();

  return (
    <div
  className="min-h-screen px-6 py-10 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/genre-bg.jpg')" }}
>
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
       className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-xl 
          hover:bg-gray-100 transition transform hover:scale-105"
      >
        Back to Home
      </button>

      <h1 className="text-4xl text-white font-bold text-center mb-2">
        Choose Your Genre
      </h1>
      <p className="text-center text-white/90 mb-10">
        What kind of story will you tell today?
      </p>

      {/* Simple Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">

        {/* FANTASY */}
        <div
          onClick={() => navigate("/story-creation?genre=fantasy")}
          className="bg-purple-400 p-6 rounded-xl shadow-md text-white hover:scale-105 transition transform cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Fantasy</h2>
            <Wand2 size={40} />
          </div>
          <p className="mt-2 opacity-80">Click to create a fantasy story</p>
        </div>

        {/* COMEDY */}
        <div
          onClick={() => navigate("/story-creation?genre=comedy")}
          className="bg-yellow-400 p-6 rounded-xl shadow-md text-white hover:scale-105 transition transform cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Comedy</h2>
            <Laugh size={40} />
          </div>
          <p className="mt-2 opacity-80">Click to create a comedy story</p>
        </div>

        {/* ROMANCE */}
        <div
          onClick={() => navigate("/story-creation?genre=romance")}
          className="bg-pink-400 p-6 rounded-xl shadow-md text-white hover:scale-105 transition transform cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Romance</h2>
            <Heart size={40} />
          </div>
          <p className="mt-2 opacity-80">Click to create a romance story</p>
        </div>

        {/* THRILLER */}
        <div
          onClick={() => navigate("/story-creation?genre=thriller")}
          className="bg-blue-400 p-6 rounded-xl shadow-md text-white hover:scale-105 transition transform cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Thriller</h2>
            <Zap size={40} />
          </div>
          <p className="mt-2 opacity-80">Click to create a thriller story</p>
        </div>

        {/* MYSTERY */}
        <div
          onClick={() => navigate("/story-creation?genre=mystery")}
          className="bg-indigo-400 p-6 rounded-xl shadow-md text-white hover:scale-105 transition transform cursor-pointer"
        >
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Mystery</h2>
            <Eye size={40} />
          </div>
          <p className="mt-2 opacity-80">Click to create a mystery story</p>
        </div>

      </div>
    </div>
  );
};

export default Genre;