'use client';

import React from 'react';

interface ActionButtonsProps {
  onReset: () => void;
  onDownload: () => void;
  isProcessing: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onReset,
  onDownload,
  isProcessing,
}) => {
  return (
    <div className="mt-6 space-y-3">
      <button
        onClick={onReset}
        disabled={isProcessing}
        className="w-full px-5 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 
                 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold rounded-xl 
                 transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl 
                 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
      >
        <span className="text-lg">🔄</span> Reset to Original
      </button>
      
      <button
        onClick={onDownload}
        disabled={isProcessing}
        className="w-full px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 
                 disabled:from-green-300 disabled:to-emerald-400 text-white font-bold rounded-xl 
                 transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl 
                 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
      >
        <span className="text-lg">💾</span> Download Image
      </button>
    </div>
  );
};
