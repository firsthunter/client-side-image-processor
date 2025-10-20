'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-12 text-center">
      <div className="bg-gradient-to-r from-indigo-900/80 to-purple-900/80 backdrop-blur-lg rounded-2xl p-6 border border-indigo-500/30 max-w-3xl mx-auto">
        <p className="text-cyan-200 font-bold text-lg mb-2 flex items-center justify-center gap-2">
          <span className="text-2xl">⚡</span>
          High-Performance Image Processing
          <span className="text-2xl">⚡</span>
        </p>
        <p className="text-gray-300 text-sm">
          Powered by Web Workers • 18 Professional Filters • 100% Client-Side
        </p>
      </div>
    </footer>
  );
};
