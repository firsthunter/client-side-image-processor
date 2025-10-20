'use client';

import React from 'react';

interface ImageStatusProps {
  width: number;
  height: number;
}

export const ImageStatus: React.FC<ImageStatusProps> = ({ width, height }) => {
  return (
    <div className="mt-4 p-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl border-2 border-green-300 shadow-lg">
      <p className="text-sm text-white font-bold flex items-center gap-2">
        <span className="text-lg">✓</span> Image loaded successfully!
      </p>
      <p className="text-xs text-green-100 mt-1 font-medium">
        📐 Size: {width} × {height} pixels
      </p>
    </div>
  );
};
