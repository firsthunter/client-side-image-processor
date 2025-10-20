/**
 * Controller Layer - Image Processor Service
 * Manages Web Worker lifecycle, image loading, and processing orchestration
 */

import { FilterType, WorkerMessage, WorkerResponse } from '@/types';
import { workerCode } from '@/workers/imageWorker';

export class ImageProcessorService {
  private worker: Worker | null = null;
  private workerUrl: string | null = null;

  /**
   * Initialize the Web Worker from the code template
   */
  initializeWorker(): void {
    if (this.worker) {
      this.terminateWorker();
    }

    try {
      // Create Blob from worker code string
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      this.workerUrl = URL.createObjectURL(blob);
      
      // Instantiate the worker
      this.worker = new Worker(this.workerUrl);
    } catch (error) {
      console.error('Failed to initialize worker:', error);
      throw new Error('Web Worker initialization failed');
    }
  }

  /**
   * Load an image file and extract its pixel data
   */
  async loadImage(file: File): Promise<{
    imageData: Uint8ClampedArray;
    width: number;
    height: number;
    dataUrl: string;
  }> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const img = new Image();
        
        img.onload = () => {
          try {
            // Create temporary canvas to extract pixel data
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            
            const ctx = canvas.getContext('2d');
            if (!ctx) {
              throw new Error('Failed to get canvas context');
            }
            
            // Draw image and extract pixel data
            ctx.drawImage(img, 0, 0);
            const imageData = ctx.getImageData(0, 0, img.width, img.height);
            
            resolve({
              imageData: imageData.data,
              width: img.width,
              height: img.height,
              dataUrl: e.target?.result as string,
            });
          } catch (error) {
            reject(error);
          }
        };
        
        img.onerror = () => {
          reject(new Error('Failed to load image'));
        };
        
        img.src = e.target?.result as string;
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsDataURL(file);
    });
  }

  /**
   * Process image with the selected filter using Web Worker
   */
  async processImage(
    imageData: Uint8ClampedArray,
    width: number,
    height: number,
    filter: FilterType,
    intensity?: number
  ): Promise<Uint8ClampedArray> {
    if (!this.worker) {
      throw new Error('Worker not initialized. Call initializeWorker() first.');
    }

    return new Promise((resolve, reject) => {
      const handleMessage = (e: MessageEvent<WorkerResponse>) => {
        const { type, processedData, error } = e.data;
        
        if (type === 'complete' && processedData) {
          this.worker?.removeEventListener('message', handleMessage);
          resolve(processedData);
        } else if (type === 'error') {
          this.worker?.removeEventListener('message', handleMessage);
          reject(new Error(error || 'Processing failed'));
        }
      };

      const handleError = (error: ErrorEvent) => {
        this.worker?.removeEventListener('message', handleMessage);
        this.worker?.removeEventListener('error', handleError);
        reject(new Error(error.message || 'Worker error'));
      };

      if (!this.worker) {
        reject(new Error('Worker lost during setup'));
        return;
      }

      this.worker.addEventListener('message', handleMessage);
      this.worker.addEventListener('error', handleError);

      // Send data to worker with message structure
      const message: WorkerMessage = {
        type: 'process',
        imageData,
        width,
        height,
        filter,
        intensity,
      };

      this.worker.postMessage(message);
    });
  }

  /**
   * Render processed data back to canvas
   */
  renderToCanvas(
    canvas: HTMLCanvasElement,
    processedData: Uint8ClampedArray,
    width: number,
    height: number
  ): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Failed to get canvas context');
    }

    canvas.width = width;
    canvas.height = height;

    // Create new Uint8ClampedArray to ensure correct type
    const clampedArray = new Uint8ClampedArray(processedData);
    const imageData = new ImageData(clampedArray, width, height);
    ctx.putImageData(imageData, 0, 0);
  }

  /**
   * Validate image file
   */
  validateImageFile(file: File): { valid: boolean; error?: string } {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const supportedFormats = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

    if (!supportedFormats.includes(file.type)) {
      return {
        valid: false,
        error: 'Unsupported format. Please use JPEG, PNG, WEBP, or GIF.',
      };
    }

    if (file.size > maxSize) {
      return {
        valid: false,
        error: 'File too large. Maximum size is 10MB.',
      };
    }

    return { valid: true };
  }

  /**
   * Clean up worker resources
   */
  terminateWorker(): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    
    if (this.workerUrl) {
      URL.revokeObjectURL(this.workerUrl);
      this.workerUrl = null;
    }
  }
}
