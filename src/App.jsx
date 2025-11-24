import React from "react";
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-[110px]">
        <HeroSection />
      </div>
    </>
  );
}

export default App;
