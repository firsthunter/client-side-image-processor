'use client';

import React from 'react';

interface ProcessingStatsProps {
  processingTime: number;
}

export const ProcessingStats: React.FC<ProcessingStatsProps> = ({ processingTime }) => {
  return (
    <div className="mt-4 p-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl border-2 border-yellow-300 shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white font-bold flex items-center gap-2">
            <span className="text-xl">⚡</span> Lightning Fast
          </p>
          <p className="text-3xl font-black text-white mt-1">
            {processingTime.toFixed(2)}ms
          </p>
          <p className="text-xs text-yellow-100 mt-1 font-medium">
            🚀 Web Worker Magic
          </p>
        </div>
        <div className="text-5xl animate-pulse">⚡</div>
      </div>
    </div>
  );
};
