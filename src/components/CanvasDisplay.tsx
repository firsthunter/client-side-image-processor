'use client';

import React from 'react';
import { ErrorDisplay } from './ErrorDisplay';
import { ImageCanvas } from './ImageCanvas';

interface CanvasDisplayProps {
  imageSrc: string | null;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isProcessing: boolean;
  error: string | null;
}

export const CanvasDisplay: React.FC<CanvasDisplayProps> = ({
  imageSrc,
  canvasRef,
  isProcessing,
  error,
}) => {
  return (
    <div className="lg:col-span-2">
      <div className="bg-gradient-to-br from-white to-gray-50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-200/50 h-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text flex items-center gap-3">
            <span className="text-3xl">🎬</span> Canvas Output
          </h2>
          {isProcessing && (
            <div className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-full shadow-lg animate-pulse">
              <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
              <span className="text-sm font-bold text-white">Processing...</span>
            </div>
          )}
        </div>
        
        <div className="relative">
          <ImageCanvas
            imageSrc={imageSrc}
            canvasRef={canvasRef}
            isProcessing={isProcessing}
          />
          
          {!imageSrc && (
            <div className="flex items-center justify-center h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-4 border-dashed border-gray-400 hover:border-blue-400 transition-all">
              <div className="text-center p-8">
                <div className="mb-6 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full blur-xl opacity-20 animate-pulse"></div>
                  <svg
                    className="relative mx-auto h-24 w-24 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-gray-700 font-bold text-xl mb-2">No image loaded yet</p>
                <p className="text-gray-500 text-sm mb-4">
                  Upload an image to start applying professional filters
                </p>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                  <span>👆</span> Upload above to begin
                </div>
              </div>
            </div>
          )}
        </div>

        {error && <ErrorDisplay error={error} />}
      </div>
    </div>
  );
};
