/**
 * View Layer - Image Canvas Display Component
 * Displays the original or processed image on canvas
 */

'use client';

import React, { useEffect, useRef } from 'react';

interface ImageCanvasProps {
  imageSrc: string | null;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isProcessing: boolean;
}

export const ImageCanvas: React.FC<ImageCanvasProps> = ({
  imageSrc,
  canvasRef,
  isProcessing,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Load original image onto canvas when imageSrc changes
  useEffect(() => {
    if (imageSrc && canvasRef.current) {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
      };
      img.src = imageSrc;
    }
  }, [imageSrc, canvasRef]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {imageSrc ? (
        <div 
          ref={containerRef}
          className="relative w-full max-w-4xl bg-gray-100 rounded-lg shadow-lg overflow-hidden"
        >
          {/* Processing Overlay */}
          {isProcessing && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
              <div className="bg-white rounded-lg p-6 flex flex-col items-center gap-3">
                <svg
                  className="w-12 h-12 text-blue-600 animate-spin"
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
                <p className="text-sm font-semibold text-gray-700">
                  Processing in Web Worker...
                </p>
              </div>
            </div>
          )}

          {/* Canvas Element */}
          <canvas
            ref={canvasRef}
            className="w-full h-auto max-h-[600px] object-contain"
          />

          {/* Image Info */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
            <p className="text-white text-sm font-medium">
              🖼️ Image loaded - Select a filter to apply
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-2xl h-96 flex flex-col items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <svg
            className="w-24 h-24 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-gray-500 text-lg font-medium">
            No image uploaded yet
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Upload an image to get started
          </p>
        </div>
      )}
    </div>
  );
};
