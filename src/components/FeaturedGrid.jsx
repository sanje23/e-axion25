import React, { useState, useEffect } from "react";
import "@fontsource/orbitron"; // Ensure you have this installed

const gridData = [
    {
        image: "/src/assets/thumbnails/ajith.jpg",
        video: "/src/assets/thumbnails/ajith.mp4",
    },
  {
    image: "/src/assets/thumbnails/rajini.jpg",
    video: "/src/assets/thumbnails/rajini.mp4",
  },
  {
    image: "/src/assets/thumbnails/vikram.jpg",
    video: "/src/assets/thumbnails/vikram.mp4",
  },
  {
    image: "/src/assets/thumbnails/suriya.jpg",
    video: "/src/assets/thumbnails/suriya.mp4",
  },
  {
    image: "/src/assets/thumbnails/vijay.jpeg",
    video: "/src/assets/thumbnails/vijay.mp4",
  },
  {
    image: "/src/assets/thumbnails/kamal.jpeg",
    video: "/src/assets/thumbnails/kamal.mp4",
  },
];

// Event date for countdown
const targetDate = new Date("2025-08-30T00:00:00");

const FeaturedGrid = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

  function getTimeRemaining() {
    const total = targetDate - new Date();
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    return { days, hours, minutes, seconds };
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    
    <div className="w-full flex flex-col items-center justify-center bg-black text-white font-[Orbitron]">
      {/* Grid Section */}
      
      <div className="flex justify-center items-end w-full h-[60vh] gap-2 px-4 overflow-hidden transition-all duration-500">
        {gridData.map((item, idx) => {
          const isHovered = hoveredIndex === idx;

          return (
            <div
              key={idx}
              className={`relative h-[85%] overflow-hidden rounded-sm group transition-all duration-500 ${
                idx % 2 === 0 ? "mt-6" : "mb-6"
              } ${isHovered ? "w-2/12" : "w-1/12"}`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={`work-${idx}`}
                className="w-full h-full object-cover opacity-50 transition-opacity duration-300 group-hover:opacity-0"
              />

              {/* Video */}
              <video
                src={item.video}
                className="absolute top-0 left-0 w-full h-full object-cover opacity-0 group-hover:opacity-90 transition-opacity duration-300"
                loop
                playsInline
                preload="auto"
                onMouseOver={(e) => e.target.play()}
                onMouseOut={(e) => {
                  e.target.pause();
                  e.target.currentTime = 0;
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Title Section */}
      <div className="mt-12 text-center animate-fadeIn">
        <h2 className="text-lg sm:text-xl text-gray-400 uppercase">
          Department of ECE Presents
        </h2>
        <h1 className="mt-2 text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-widest uppercase">
          E-Axion <span className="text-red-600">'25</span>
          <span className="ml-1 animate-blink">|</span>
        </h1>

        {/* Countdown Timer */}
        <div className="mt-6 text-xl sm:text-2xl">
          Commences In
          <div className="mt-2 text-white text-lg sm:text-xl tracking-wider">
            {timeLeft.days}D : {timeLeft.hours}H : {timeLeft.minutes}M : {timeLeft.seconds}s
          </div>
        </div>

        {/* Enter Button */}
        <button className="mt-6 px-10 py-3 text-lg sm:text-xl font-semibold text-black bg-white rounded-full shadow-xl hover:scale-105 hover:bg-red-600 hover:text-white transition-transform duration-500">
          Grab Tickets →
        </button>

      </div>
    </div>
  );
};

export default FeaturedGrid;
