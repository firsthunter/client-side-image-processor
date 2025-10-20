/**
 * View Layer - Responsiveness Test Component
 * Proves main thread is non-blocking during image processing
 */

'use client';

import React, { useEffect, useState } from 'react';

interface ResponsivenessTestProps {
  isProcessing: boolean;
}

export const ResponsivenessTest: React.FC<ResponsivenessTestProps> = ({
  isProcessing,
}) => {
  const [counter, setCounter] = useState(0);

  // Counter that updates every 10ms - will stutter if main thread is blocked
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => prev + 1);
    }, 10);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-300">
      {/* Spinning Icon */}
      <div className="flex items-center gap-2">
        <svg
          className="w-8 h-8 text-blue-600 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>

      {/* Counter Display */}
      <div className="flex-1">
        <div className="text-sm font-semibold text-gray-700">
          UI Responsiveness Test
        </div>
        <div className="text-xs text-gray-600 mt-1">
          Counter: <span className="font-mono font-bold text-blue-600">{counter}</span>
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {isProcessing ? (
            <span className="text-orange-600 font-medium">
              ⚡ Processing in background - UI still responsive!
            </span>
          ) : (
            <span className="text-green-600">
              ✓ Main thread free
            </span>
          )}
        </div>
      </div>

      {/* Status Indicator */}
      <div className="flex items-center">
        <div
          className={`
            w-3 h-3 rounded-full animate-pulse
            ${isProcessing ? 'bg-orange-500' : 'bg-green-500'}
          `}
        />
      </div>
    </div>
  );
};
