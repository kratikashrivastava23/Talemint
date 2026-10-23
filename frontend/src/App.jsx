import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome";
import Genre from "./components/Genre";
import StoryCreation from "./components/StoryCreation";
import StoryDisplay from "./components/StoryDisplay";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/story-creation" element={<StoryCreation />} />
         <Route path="/story-display" element={<StoryDisplay />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;