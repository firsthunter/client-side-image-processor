'use client';

import { ActionButtons } from '@/components/ActionButtons';
import { CanvasDisplay } from '@/components/CanvasDisplay';
import { FilterControls } from '@/components/FilterControls';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ImageStatus } from '@/components/ImageStatus';
import { ImageUploader } from '@/components/ImageUploader';
import { ProcessingStats } from '@/components/ProcessingStats';
import { ImageProcessorService } from '@/services/ImageProcessorService';
import { FilterType } from '@/types';
import { useCallback, useEffect, useRef, useState } from 'react';

export default function Home() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('chrome');
  const [intensity, setIntensity] = useState(1.0);
  const [error, setError] = useState<string | null>(null);
  const [processingTime, setProcessingTime] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const serviceRef = useRef<ImageProcessorService | null>(null);
  const imageDataRef = useRef<{
    data: Uint8ClampedArray;
    width: number;
    height: number;
  } | null>(null);

  useEffect(() => {
    serviceRef.current = new ImageProcessorService();
    serviceRef.current.initializeWorker();

    return () => {
      if (serviceRef.current) {
        serviceRef.current.terminateWorker();
      }
    };
  }, []);

  const handleFilterChange = useCallback((filter: FilterType) => {
    setSelectedFilter(filter);
    if (filter === 'pixelate') setIntensity(10);
    else if (filter === 'motion-blur') setIntensity(15);
    else if (filter === 'blur') setIntensity(5);
    else if (filter === 'dramatic' || filter === 'vibrant') setIntensity(1.5);
    else setIntensity(1.0);
  }, []);

  const handleImageSelect = useCallback(async (file: File) => {
    if (!serviceRef.current) return;

    try {
      setError(null);
      setIsProcessing(true);

      const result = await serviceRef.current.loadImage(file);
      
      imageDataRef.current = {
        data: result.imageData,
        width: result.width,
        height: result.height,
      };

      setImageSrc(result.dataUrl);
      setProcessingTime(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load image');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleApplyFilter = useCallback(async () => {
    if (!serviceRef.current || !imageDataRef.current || !canvasRef.current) {
      return;
    }

    try {
      setError(null);
      setIsProcessing(true);

      const startTime = performance.now();

      const processedData = await serviceRef.current.processImage(
        imageDataRef.current.data,
        imageDataRef.current.width,
        imageDataRef.current.height,
        selectedFilter,
        intensity
      );

      const endTime = performance.now();
      setProcessingTime(endTime - startTime);

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        throw new Error('Failed to get canvas context');
      }

      const imageData = ctx.createImageData(
        imageDataRef.current.width,
        imageDataRef.current.height
      );
      
      imageData.data.set(processedData);
      ctx.putImageData(imageData, 0, 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process image');
    } finally {
      setIsProcessing(false);
    }
  }, [selectedFilter, intensity]);

  const handleReset = useCallback(() => {
    if (!imageDataRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    const imageData = ctx.createImageData(
      imageDataRef.current.width,
      imageDataRef.current.height
    );
    
    imageData.data.set(imageDataRef.current.data);
    ctx.putImageData(imageData, 0, 0);
    setProcessingTime(null);
  }, []);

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
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      
      <div className="relative container mx-auto px-4 py-8 max-w-7xl">
        <Header />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gradient-to-br from-white to-blue-50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-blue-200/50 hover:shadow-blue-500/20 transition-all duration-300">
              <h2 className="text-xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-4 flex items-center gap-2">
                <span className="text-2xl">📤</span> Upload Image
              </h2>
              <ImageUploader
                onImageSelect={handleImageSelect}
                disabled={isProcessing}
              />
              
              {imageSrc && imageDataRef.current && (
                <ImageStatus
                  width={imageDataRef.current.width}
                  height={imageDataRef.current.height}
                />
              )}
            </div>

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

              {imageSrc && (
                <ActionButtons
                  onReset={handleReset}
                  onDownload={handleDownload}
                  isProcessing={isProcessing}
                />
              )}

              {processingTime !== null && (
                <ProcessingStats processingTime={processingTime} />
              )}
            </div>
          </div>

          <CanvasDisplay
            imageSrc={imageSrc}
            canvasRef={canvasRef}
            isProcessing={isProcessing}
            error={error}
          />
        </div>

        <Footer />
      </div>
    </main>
  );
}
