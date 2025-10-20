/**
 * Main Application Page - Client-Side High-Performance Image Processor
 * Orchestrates all components and manages Web Worker-based image processing
 * Follows MVC architecture with complete non-blocking UI
 */

'use client';

import { FilterControls } from '@/components/FilterControls';
import { ImageCanvas } from '@/components/ImageCanvas';
import { ImageUploader } from '@/components/ImageUploader';
import { ImageProcessorService } from '@/services/ImageProcessorService';
import { FilterType } from '@/types';
import { useCallback, useEffect, useRef, useState } from 'react';

export default function Home() {
  // State Management
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('chrome');
  const [intensity, setIntensity] = useState(1.0);
  const [error, setError] = useState<string | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);

  // Update intensity when filter changes
  const handleFilterChange = useCallback((filter: FilterType) => {
    setSelectedFilter(filter);
    // Set appropriate default intensity for each filter
    if (filter === 'pixelate') setIntensity(10);
    else if (filter === 'motion-blur') setIntensity(15);
    else if (filter === 'blur') setIntensity(5);
    else if (filter === 'dramatic' || filter === 'vibrant') setIntensity(1.5);
    else setIntensity(1.0);
  }, []);

  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const serviceRef = useRef<ImageProcessorService | null>(null);
  const imageDataRef = useRef<{
    data: Uint8ClampedArray;
    width: number;
    height: number;
  } | null>(null);

  // Initialize Image Processor Service
  useEffect(() => {
    serviceRef.current = new ImageProcessorService();
    serviceRef.current.initializeWorker();

    return () => {
      if (serviceRef.current) {
        serviceRef.current.terminateWorker();
      }
    };
  }, []);

  /**
   * Handle Image Selection
   * Loads the image and stores its pixel data
   */
  const handleImageSelect = useCallback(async (file: File) => {
    if (!serviceRef.current) return;

    try {
      setError(null);
      setIsProcessing(true);

      // Load image and extract pixel data
      const result = await serviceRef.current.loadImage(file);
      
      // Store original image data for reprocessing with different filters
      imageDataRef.current = {
        data: result.imageData,
        width: result.width,
        height: result.height,
      };

      // Set image source for canvas display
      setImageSrc(result.dataUrl);
      setProcessingTime(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load image');
      console.error('Image load error:', err);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  /**
   * Apply Selected Filter
   * Offloads processing to Web Worker and updates canvas
   */
  const handleApplyFilter = useCallback(async () => {
    if (!serviceRef.current || !imageDataRef.current || !canvasRef.current) {
      return;
    }

    try {
      setError(null);
      setIsProcessing(true);

      const startTime = performance.now();

      // Process image using Web Worker (non-blocking)
      const processedData = await serviceRef.current.processImage(
        imageDataRef.current.data,
        imageDataRef.current.width,
        imageDataRef.current.height,
        selectedFilter,
        intensity
      );

      const endTime = performance.now();
      setProcessingTime(endTime - startTime);

      // Render processed image on canvas
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        throw new Error('Failed to get canvas context');
      }

      // Create ImageData object and paint to canvas
      const imageData = ctx.createImageData(
        imageDataRef.current.width,
        imageDataRef.current.height
      );
      
      // Copy processed data into ImageData
      imageData.data.set(processedData);
      
      ctx.putImageData(imageData, 0, 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
      console.error('Processing error:', err);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedFilter, intensity]);

  /**
   * Reset to Original Image
   */
  const handleReset = useCallback(() => {
    if (!imageDataRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    // Restore original image data
    const imageData = ctx.createImageData(
      imageDataRef.current.width,
      imageDataRef.current.height
    );
    
    // Copy original data into ImageData
    imageData.data.set(imageDataRef.current.data);
    
    ctx.putImageData(imageData, 0, 0);
    setProcessingTime(null);
  }, []);

  /**
   * Download Processed Image
   */
  const handleDownload = useCallback(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `processed-${selectedFilter}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [selectedFilter]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      
      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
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
          
          {/* Biker Special Feature Banner */}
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

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Image Upload Card */}
            <div className="bg-gradient-to-br from-white to-blue-50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-blue-200/50 hover:shadow-blue-500/20 transition-all duration-300">
              <h2 className="text-xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-4 flex items-center gap-2">
                <span className="text-2xl">📤</span> Upload Image
              </h2>
              <ImageUploader
                onImageSelect={handleImageSelect}
                disabled={isProcessing}
              />
              
              {imageSrc && (
                <div className="mt-4 p-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl border-2 border-green-300 shadow-lg">
                  <p className="text-sm text-white font-bold flex items-center gap-2">
                    <span className="text-lg">✓</span> Image loaded successfully!
                  </p>
                  {imageDataRef.current && (
                    <p className="text-xs text-green-100 mt-1 font-medium">
                      📐 Size: {imageDataRef.current.width} × {imageDataRef.current.height} pixels
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Filter Controls Card */}
            <div className="bg-gradient-to-br from-white to-purple-50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-purple-200/50 hover:shadow-purple-500/20 transition-all duration-300">
              <h2 className="text-xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text mb-4 flex items-center gap-2">
                <span className="text-2xl">🎨</span> Filter Controls
              </h2>
              <FilterControls
                selectedFilter={selectedFilter}
                onFilterChange={handleFilterChange}
                intensity={intensity}
                onIntensityChange={setIntensity}
                onApply={handleApplyFilter}
                disabled={isProcessing}
                hasImage={imageSrc !== null}
              />

              {/* Action Buttons */}
              {imageSrc && (
                <div className="mt-6 space-y-3">
                  <button
                    onClick={handleReset}
                    disabled={isProcessing}
                    className="w-full px-5 py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 
                             disabled:from-gray-300 disabled:to-gray-400 text-white font-bold rounded-xl 
                             transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl 
                             hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span className="text-lg">🔄</span> Reset to Original
                  </button>
                  
                  <button
                    onClick={handleDownload}
                    disabled={isProcessing}
                    className="w-full px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 
                             disabled:from-green-300 disabled:to-emerald-400 text-white font-bold rounded-xl 
                             transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl 
                             hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span className="text-lg">💾</span> Download Image
                  </button>
                </div>
              )}

              {/* Processing Stats */}
              {processingTime !== null && (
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
              )}
            </div>
          </div>

          {/* Right Panel - Canvas Display */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-white to-gray-50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-200/50 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text flex items-center gap-3">
                  <span className="text-3xl">🎬</span> Canvas Output
                </h2>
                {isProcessing && (
                  <div className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 rounded-full shadow-lg animate-pulse">
                    <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
                    <span className="text-sm font-bold text-white">
                      Processing...
                    </span>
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

              {/* Error Display */}
              {error && (
                <div className="mt-6 p-5 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl border-2 border-red-400 shadow-2xl animate-shake">
                  <div className="flex items-start gap-4">
                    <span className="text-white text-3xl">⚠️</span>
                    <div className="flex-1">
                      <p className="font-black text-white text-lg">Oops! Something went wrong</p>
                      <p className="text-sm text-red-100 mt-1 font-medium">{error}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <footer className="mt-12 text-center">
          <div className="bg-gradient-to-r from-indigo-900/80 to-purple-900/80 backdrop-blur-lg rounded-2xl p-6 border border-indigo-500/30 max-w-3xl mx-auto">
            <p className="text-cyan-200 font-bold text-lg mb-2 flex items-center justify-center gap-2">
              <span className="text-2xl">⚡</span>
              High-Performance Image Processing
              <span className="text-2xl">⚡</span>
            </p>
            <p className="text-gray-300 text-sm">
              Powered by Web Workers • 18 Professional Filters • Zero UI Lag • 100% Client-Side
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
