'use client';

import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8">
      <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full">
        <span className="text-white font-bold text-sm">🏍️ NOW WITH BIKER EDITION</span>
      </div>
      <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-3 drop-shadow-2xl">
        🖼️ Image Processor Pro
      </h1>
      <p className="text-cyan-200 text-base md:text-lg mb-4 font-medium">
        High-Performance Web Worker • 18 Professional Filters • Zero Lag
      </p>
      
      <div className="max-w-5xl mx-auto relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
        <div className="relative bg-gradient-to-r from-gray-900 to-black text-white p-6 rounded-2xl border border-orange-500/50">
          <div className="flex items-center justify-center gap-4 flex-wrap mb-3">
            <div className="animate-bounce">
              <span className="text-4xl drop-shadow-lg">🏍️</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              EXCLUSIVE BIKER EDITION
            </h2>
            <div className="animate-bounce [animation-delay:0.2s]">
              <span className="text-4xl drop-shadow-lg">🏍️</span>
            </div>
          </div>
          <p className="text-sm md:text-base text-gray-300 text-center mb-4">
            Premium filters crafted for motorcycle photography • Chrome • Sunset Ride • Night Ride • Motion Blur • Road Warrior
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap text-xs md:text-sm">
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 rounded-full font-bold shadow-lg hover:scale-110 transition-transform cursor-default">
              🌇 Golden Hour
            </span>
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 rounded-full font-bold shadow-lg hover:scale-110 transition-transform cursor-default">
              🌙 Night Mode
            </span>
            <span className="bg-gradient-to-r from-gray-400 to-gray-500 px-4 py-2 rounded-full font-bold shadow-lg hover:scale-110 transition-transform cursor-default">
              ✨ Chrome Finish
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
