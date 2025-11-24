import React from "react";
import bgImage from "../../assets/images/couple_pic.jpg";

export default function HeroSection() {
  return (
    <section
      className="relative w-full h-[1200px] md:h-[1300px] text-white flex items-start justify-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45"></div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center mt-[180px] px-4 w-full">

        {/* Badge */}
        <div className="px-5 py-2 rounded-full bg-white/10 border border-gold text-[14px] font-medium text-gold backdrop-blur-md mb-6">
          #1 Event Platform in Africa
        </div>

        {/* Heading */}
        <h1 className="font-display text-center text-[50px] md:text-[72px] leading-[1.2] font-bold mb-6">
          <span className="text-gold">Plan.</span>{" "}
          <span className="text-white">Book.</span>{" "}
          <span className="text-gold">Celebrate.</span>
        </h1>

        {/* Subtext */}
        <p className="text-center text-[18px] md:text-[20px] text-gray-200 leading-relaxed max-w-[780px] mb-10">
          Connect with verified event professionals across Africa. From intimate
          gatherings to grand celebrations, we make every event unforgettable.
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-5 mb-16">
          <button className="px-8 py-3 bg-gold text-dark rounded-lg font-semibold text-[16px] shadow-md hover:brightness-95 transition">
            Get Started
          </button>

          <button className="px-8 py-3 border border-gold text-gold rounded-lg font-medium text-[16px] hover:bg-gold/10 transition">
            Join as a Provider
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="w-[900px] max-w-full bg-white/20 backdrop-blur-xl rounded-2xl shadow-lg flex items-center px-6 py-4 gap-4 mb-20">

          <input
            type="text"
            placeholder="What service do you need?"
            className="flex-1 px-4 py-3 rounded-lg bg-gray-100 text-gray-800 outline-none"
          />

          <select className="w-[180px] px-4 py-3 rounded-lg bg-gray-100 text-gray-800 outline-none">
            <option>Select Location</option>
            <option>Lagos</option>
            <option>Abuja</option>
            <option>Accra</option>
          </select>

          <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3 w-[180px]">
            <input
              type="text"
              placeholder="mm/dd/yyyy"
              className="flex-1 bg-transparent outline-none text-gray-800"
            />
            <span className="text-gray-600">📅</span>
          </div>

          <button className="px-8 py-3 bg-gold text-dark font-semibold rounded-lg hover:brightness-95 transition">
            Search
          </button>
        </div>

        {/* STATISTICS SECTION */}
        <div className="flex items-center justify-center gap-24 text-center">

          <div>
            <h2 className="text-gold text-[36px] font-bold">10,000+</h2>
            <p className="text-gray-200 text-[16px]">Verified Vendors</p>
          </div>

          <div>
            <h2 className="text-gold text-[36px] font-bold">50,000+</h2>
            <p className="text-gray-200 text-[16px]">Events Completed</p>
          </div>

          <div>
            <h2 className="text-gold text-[36px] font-bold">25+</h2>
            <p className="text-gray-200 text-[16px]">African Countries</p>
          </div>

        </div>
      </div>
    </section>
  );
}
