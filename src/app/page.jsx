"use client";

import { useState, useEffect } from "react";

const images = [
  "https://i.ibb.co/MDFtpNtc/a6.webp",
  "https://i.ibb.co/4RT9Ygzh/f3.jpg",
  "https://i.ibb.co/XrR2M3SP/p2.jpg",
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center text-center text-white overflow-hidden">

      {/* Background Image (medium size cover) */}
      <img
        src={images[current]}
        alt="slide"
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-3xl">
        <h1 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3">
          Discover the Best Products for Your Furry Friend
        </h1>
        <p className="text-sm sm:text-lg md:text-xl mb-6 opacity-90">
          Premium quality, unbeatable prices, and fast delivery right at your doorstep.
        </p>
        <button className="px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded font-semibold transition">
          Shop Now
        </button>
      </div>

      {/* Slide Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${current === idx ? "bg-white scale-110" : "bg-white/50 hover:bg-white"
              }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
