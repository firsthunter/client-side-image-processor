'use client';

import React from 'react';

interface ErrorDisplayProps {
  error: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error }) => {
  return (
    <div className="mt-6 p-5 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl border-2 border-red-400 shadow-2xl animate-shake">
      <div className="flex items-start gap-4">
        <span className="text-white text-3xl">⚠️</span>
        <div className="flex-1">
          <p className="font-black text-white text-lg">Oops! Something went wrong</p>
          <p className="text-sm text-red-100 mt-1 font-medium">{error}</p>
        </div>
      </div>
    </div>
  );
};
