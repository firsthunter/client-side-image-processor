/**
 * Web Worker Code Template
 * Contains all image processing algorithms to be executed in a separate thread
 */

export const workerCode = `
/**
 * Heavy computational filters for image processing
 * All filters operate on raw pixel data (RGBA format)
 */

// Pixelation Filter - Groups pixels into blocks
function applyPixelation(data, width, height, intensity = 10) {
  const blockSize = Math.max(2, Math.floor(intensity));
  const processed = new Uint8ClampedArray(data.length);
  
  for (let y = 0; y < height; y += blockSize) {
    for (let x = 0; x < width; x += blockSize) {
      let r = 0, g = 0, b = 0, a = 0;
      let count = 0;
      
      // Calculate average color for the block
      for (let by = 0; by < blockSize && y + by < height; by++) {
        for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
          const idx = ((y + by) * width + (x + bx)) * 4;
          r += data[idx];
          g += data[idx + 1];
          b += data[idx + 2];
          a += data[idx + 3];
          count++;
        }
      }
      
      // Apply average color to entire block
      r = Math.floor(r / count);
      g = Math.floor(g / count);
      b = Math.floor(b / count);
      a = Math.floor(a / count);
      
      for (let by = 0; by < blockSize && y + by < height; by++) {
        for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
          const idx = ((y + by) * width + (x + bx)) * 4;
          processed[idx] = r;
          processed[idx + 1] = g;
          processed[idx + 2] = b;
          processed[idx + 3] = a;
        }
      }
    }
  }
  
  return processed;
}

// Sepia Tone Filter - Applies warm vintage effect
function applySepia(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Sepia matrix transformation
    const tr = Math.min(255, (r * 0.393) + (g * 0.769) + (b * 0.189));
    const tg = Math.min(255, (r * 0.349) + (g * 0.686) + (b * 0.168));
    const tb = Math.min(255, (r * 0.272) + (g * 0.534) + (b * 0.131));
    
    // Blend with original based on intensity
    processed[i] = r + (tr - r) * intensity;
    processed[i + 1] = g + (tg - g) * intensity;
    processed[i + 2] = b + (tb - b) * intensity;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Grayscale Filter - Converts to black and white
function applyGrayscale(data, width, height) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const gray = Math.floor(
      data[i] * 0.299 + 
      data[i + 1] * 0.587 + 
      data[i + 2] * 0.114
    );
    processed[i] = gray;
    processed[i + 1] = gray;
    processed[i + 2] = gray;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Invert Filter - Negative effect
function applyInvert(data, width, height) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    processed[i] = 255 - data[i];
    processed[i + 1] = 255 - data[i + 1];
    processed[i + 2] = 255 - data[i + 2];
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Box Blur Filter - Heavy computational blur
function applyBlur(data, width, height, intensity = 5) {
  const processed = new Uint8ClampedArray(data.length);
  const radius = Math.max(1, Math.floor(intensity));
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      let count = 0;
      
      // Sample surrounding pixels
      for (let ky = -radius; ky <= radius; ky++) {
        for (let kx = -radius; kx <= radius; kx++) {
          const nx = Math.max(0, Math.min(width - 1, x + kx));
          const ny = Math.max(0, Math.min(height - 1, y + ky));
          const idx = (ny * width + nx) * 4;
          
          r += data[idx];
          g += data[idx + 1];
          b += data[idx + 2];
          a += data[idx + 3];
          count++;
        }
      }
      
      const idx = (y * width + x) * 4;
      processed[idx] = Math.floor(r / count);
      processed[idx + 1] = Math.floor(g / count);
      processed[idx + 2] = Math.floor(b / count);
      processed[idx + 3] = Math.floor(a / count);
    }
  }
  
  return processed;
}

// === TRENDY FILTERS ===

// Vintage Filter - Film-like aesthetic with fade and grain simulation
function applyVintage(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Faded look with reduced contrast
    let nr = r * 0.9 + 40;
    let ng = g * 0.85 + 35;
    let nb = b * 0.7 + 30;
    
    // Add slight sepia
    nr = nr * 1.1;
    ng = ng * 0.95;
    nb = nb * 0.8;
    
    // Blend with original
    processed[i] = Math.min(255, r + (nr - r) * intensity);
    processed[i + 1] = Math.min(255, g + (ng - g) * intensity);
    processed[i + 2] = Math.min(255, b + (nb - b) * intensity);
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Vibrant Filter - Boosted saturation and colors
function applyVibrant(data, width, height, intensity = 1.5) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Calculate luminance
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    
    // Boost saturation
    const factor = 1 + (intensity - 1) * 0.5;
    processed[i] = Math.min(255, Math.max(0, lum + (r - lum) * factor));
    processed[i + 1] = Math.min(255, Math.max(0, lum + (g - lum) * factor));
    processed[i + 2] = Math.min(255, Math.max(0, lum + (b - lum) * factor));
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Cool Filter - Blue/cyan tones for modern look
function applyCool(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Add blue/cyan tint
    const nr = r * 0.88;
    const ng = g * 0.95;
    const nb = b * 1.15;
    
    processed[i] = r + (nr - r) * intensity;
    processed[i + 1] = g + (ng - g) * intensity;
    processed[i + 2] = Math.min(255, b + (nb - b) * intensity);
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Warm Filter - Orange/yellow tones
function applyWarm(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Add warm tint
    const nr = r * 1.15;
    const ng = g * 1.05;
    const nb = b * 0.85;
    
    processed[i] = Math.min(255, r + (nr - r) * intensity);
    processed[i + 1] = Math.min(255, g + (ng - g) * intensity);
    processed[i + 2] = b + (nb - b) * intensity;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Dramatic Filter - High contrast with deep shadows
function applyDramatic(data, width, height, intensity = 1.5) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // S-curve contrast adjustment
    const factor = intensity;
    const adjust = (val) => {
      const normalized = val / 255;
      const curved = normalized < 0.5 
        ? Math.pow(normalized * 2, factor) / 2
        : 1 - Math.pow((1 - normalized) * 2, factor) / 2;
      return curved * 255;
    };
    
    processed[i] = adjust(r);
    processed[i + 1] = adjust(g);
    processed[i + 2] = adjust(b);
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Neon Filter - Electric glow effect
function applyNeon(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Boost bright colors, darken dark ones
    const threshold = 100;
    const boost = intensity * 1.5;
    
    const nr = r > threshold ? Math.min(255, r * boost) : r * 0.7;
    const ng = g > threshold ? Math.min(255, g * boost) : g * 0.7;
    const nb = b > threshold ? Math.min(255, b * boost) : b * 0.7;
    
    processed[i] = nr;
    processed[i + 1] = ng;
    processed[i + 2] = nb;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Cyberpunk Filter - Pink/blue neon aesthetic
function applyCyberpunk(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // High contrast with pink and cyan
    const avg = (r + g + b) / 3;
    const nr = avg < 128 ? b * 1.3 : Math.min(255, r * 1.4);
    const ng = g * 0.8;
    const nb = avg < 128 ? Math.min(255, b * 1.4) : r * 0.9;
    
    processed[i] = r + (nr - r) * intensity;
    processed[i + 1] = g + (ng - g) * intensity;
    processed[i + 2] = Math.min(255, b + (nb - b) * intensity);
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// === BIKER/MOTORCYCLE FILTERS ===

// Chrome Filter - Metallic shiny effect
function applyChrome(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // High contrast metallic look
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const factor = lum < 128 ? 0.6 : 1.4;
    
    const nr = Math.min(255, r * factor);
    const ng = Math.min(255, g * factor);
    const nb = Math.min(255, b * factor);
    
    // Add slight blue tint for metallic look
    processed[i] = nr * 0.95;
    processed[i + 1] = ng * 0.95;
    processed[i + 2] = Math.min(255, nb * 1.05);
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Sunset Ride Filter - Golden hour motorcycle shots
function applySunsetRide(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Warm golden tones with purple shadows
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    
    let nr, ng, nb;
    if (lum > 128) {
      // Highlights: warm orange/gold
      nr = Math.min(255, r * 1.25);
      ng = Math.min(255, g * 1.1);
      nb = b * 0.75;
    } else {
      // Shadows: deep purple/blue
      nr = r * 0.9;
      ng = g * 0.8;
      nb = Math.min(255, b * 1.2);
    }
    
    processed[i] = r + (nr - r) * intensity;
    processed[i + 1] = g + (ng - g) * intensity;
    processed[i + 2] = b + (nb - b) * intensity;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Night Ride Filter - Dark moody with enhanced lights
function applyNightride(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    
    // Darken overall but boost bright spots (lights)
    let factor;
    if (lum > 180) {
      factor = 1.5; // Boost lights
    } else if (lum > 100) {
      factor = 0.7; // Dim midtones
    } else {
      factor = 0.4; // Deep shadows
    }
    
    const nr = Math.min(255, r * factor);
    const ng = Math.min(255, g * factor);
    const nb = Math.min(255, b * factor * 1.1); // Slight blue tint
    
    processed[i] = r + (nr - r) * intensity;
    processed[i + 1] = g + (ng - g) * intensity;
    processed[i + 2] = b + (nb - b) * intensity;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Motion Blur Filter - Speed effect (horizontal)
function applyMotionBlur(data, width, height, intensity = 10) {
  const processed = new Uint8ClampedArray(data.length);
  const blurRadius = Math.max(3, Math.floor(intensity));
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      let count = 0;
      
      // Horizontal blur for motion effect
      for (let kx = -blurRadius; kx <= blurRadius; kx++) {
        const nx = Math.max(0, Math.min(width - 1, x + kx));
        const idx = (y * width + nx) * 4;
        
        r += data[idx];
        g += data[idx + 1];
        b += data[idx + 2];
        a += data[idx + 3];
        count++;
      }
      
      const idx = (y * width + x) * 4;
      processed[idx] = Math.floor(r / count);
      processed[idx + 1] = Math.floor(g / count);
      processed[idx + 2] = Math.floor(b / count);
      processed[idx + 3] = Math.floor(a / count);
    }
  }
  
  return processed;
}

// Road Warrior Filter - Gritty, desaturated with contrast
function applyRoadWarrior(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Desaturate
    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    
    // High contrast
    const contrast = 1.5;
    const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
    const contrasted = (val) => Math.min(255, Math.max(0, factor * (val - 128) + 128));
    
    // Blend desaturation with original (partial desaturation)
    const desatFactor = 0.5;
    const nr = r * (1 - desatFactor) + gray * desatFactor;
    const ng = g * (1 - desatFactor) + gray * desatFactor;
    const nb = b * (1 - desatFactor) + gray * desatFactor;
    
    processed[i] = contrasted(nr);
    processed[i + 1] = contrasted(ng);
    processed[i + 2] = contrasted(nb);
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Metallic Filter - Silver/steel look
function applyMetallic(data, width, height, intensity = 1.0) {
  const processed = new Uint8ClampedArray(data.length);
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    // Grayscale with enhanced contrast
    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    
    // Enhance highlights and shadows
    let metal;
    if (gray > 170) {
      metal = Math.min(255, gray * 1.2); // Bright highlights
    } else if (gray < 85) {
      metal = gray * 0.6; // Deep shadows
    } else {
      metal = gray; // Midtones
    }
    
    // Slight cool tint
    const nr = metal * 0.98;
    const ng = metal * 0.98;
    const nb = metal * 1.02;
    
    processed[i] = r + (nr - r) * intensity;
    processed[i + 1] = g + (ng - g) * intensity;
    processed[i + 2] = b + (nb - b) * intensity;
    processed[i + 3] = data[i + 3];
  }
  
  return processed;
}

// Worker Message Handler
self.onmessage = function(e) {
  try {
    const { type, imageData, width, height, filter, intensity } = e.data;
    
    if (type !== 'process') {
      throw new Error('Unknown message type');
    }
    
    let processedData;
    
    // Apply the requested filter
    switch (filter) {
      // Classic Filters
      case 'pixelate':
        processedData = applyPixelation(imageData, width, height, intensity || 10);
        break;
      case 'sepia':
        processedData = applySepia(imageData, width, height, intensity || 1.0);
        break;
      case 'grayscale':
        processedData = applyGrayscale(imageData, width, height);
        break;
      case 'invert':
        processedData = applyInvert(imageData, width, height);
        break;
      case 'blur':
        processedData = applyBlur(imageData, width, height, intensity || 5);
        break;
      
      // Trendy Filters
      case 'vintage':
        processedData = applyVintage(imageData, width, height, intensity || 1.0);
        break;
      case 'vibrant':
        processedData = applyVibrant(imageData, width, height, intensity || 1.5);
        break;
      case 'cool':
        processedData = applyCool(imageData, width, height, intensity || 1.0);
        break;
      case 'warm':
        processedData = applyWarm(imageData, width, height, intensity || 1.0);
        break;
      case 'dramatic':
        processedData = applyDramatic(imageData, width, height, intensity || 1.5);
        break;
      case 'neon':
        processedData = applyNeon(imageData, width, height, intensity || 1.0);
        break;
      case 'cyberpunk':
        processedData = applyCyberpunk(imageData, width, height, intensity || 1.0);
        break;
      
      // Biker/Motorcycle Filters
      case 'chrome':
        processedData = applyChrome(imageData, width, height, intensity || 1.0);
        break;
      case 'sunset-ride':
        processedData = applySunsetRide(imageData, width, height, intensity || 1.0);
        break;
      case 'nightride':
        processedData = applyNightride(imageData, width, height, intensity || 1.0);
        break;
      case 'motion-blur':
        processedData = applyMotionBlur(imageData, width, height, intensity || 10);
        break;
      case 'road-warrior':
        processedData = applyRoadWarrior(imageData, width, height, intensity || 1.0);
        break;
      case 'metallic':
        processedData = applyMetallic(imageData, width, height, intensity || 1.0);
        break;
      
      default:
        throw new Error('Unknown filter type: ' + filter);
    }
    
    // Send back using transferable objects for optimal performance
    self.postMessage(
      { type: 'complete', processedData },
      [processedData.buffer]
    );
  } catch (error) {
    self.postMessage({
      type: 'error',
      error: error.message || 'Processing failed'
    });
  }
};
`;
