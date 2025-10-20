/**
 * Model Layer - Type Definitions
 * Defines all interfaces and types for the image processor application
 */

export type FilterType = 
  // Classic Filters
  | 'pixelate' | 'sepia' | 'grayscale' | 'invert' | 'blur'
  // Trendy Filters
  | 'vintage' | 'vibrant' | 'cool' | 'warm' | 'dramatic' | 'neon' | 'cyberpunk'
  // Biker/Motorcycle Filters
  | 'chrome' | 'sunset-ride' | 'nightride' | 'motion-blur' | 'road-warrior' | 'metallic';

export interface ImageData {
  data: Uint8ClampedArray;
  width: number;
  height: number;
}

export interface WorkerMessage {
  type: 'process';
  imageData: Uint8ClampedArray;
  width: number;
  height: number;
  filter: FilterType;
  intensity?: number;
}

export interface WorkerResponse {
  type: 'complete' | 'error';
  processedData?: Uint8ClampedArray;
  error?: string;
}

export interface ProcessingState {
  isProcessing: boolean;
  progress?: number;
  error?: string | null;
}

export interface ImageProcessorConfig {
  maxImageSize?: number;
  supportedFormats?: string[];
}
