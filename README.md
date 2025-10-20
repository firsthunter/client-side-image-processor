# 🖼️ Client-Side High-Performance Image Processor

A blazing-fast, client-side image processing application built with **Web Workers** for non-blocking UI performance. Features **18 professional filters** including a special **Biker Edition** for motorcycle enthusiasts! 🏍️

## ✨ Features

- 🚀 **Web Worker-Powered**: All heavy processing runs in background threads
- 🎨 **18 Professional Filters**: Classic, Trendy, and Biker-specific effects
- 🏍️ **Biker Edition**: 6 exclusive filters for motorcycle photography
- ⚡ **100% Non-Blocking**: Watch the spinner - it never stops during processing!
- 📱 **Fully Responsive**: Works on all devices
- 💾 **Download Results**: Save processed images instantly
- 🎯 **MVC Architecture**: Clean, maintainable code structure

## 🎨 Filter Categories

### Classic Filters (5)
Pixelate, Sepia, Grayscale, Invert, Blur

### Trendy Filters (7)
Vintage, Vibrant, Cool, Warm, Dramatic, Neon, Cyberpunk

### 🏍️ Biker Edition (6)
- **Chrome**: Metallic shiny effect for polished parts
- **Sunset Ride**: Golden hour perfection with warm tones
- **Night Ride**: Dark moody atmosphere with enhanced lights
- **Motion Blur**: Add speed effects to your shots
- **Road Warrior**: Gritty, desaturated, high-contrast
- **Metallic**: Silver/steel look for mechanical details

📖 See [FILTERS_GUIDE.md](./FILTERS_GUIDE.md) for detailed descriptions and tips!

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🏗️ Architecture

### MVC Pattern
- **Model**: Type definitions in `src/types/`
- **View**: React components in `src/components/`
- **Controller**: Business logic in `src/services/`

### Web Worker Implementation
- Worker code defined as template literal in `src/workers/imageWorker.ts`
- Creates Blob → URL → Worker instance for optimal performance
- Uses transferable objects for zero-copy data transfer

### Key Technologies
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Web Workers API** - Parallel processing
- **Canvas API** - Pixel manipulation

## 📸 Usage Tips

### For Motorcycle Enthusiasts

1. **Showcase Chrome**: Use the Chrome or Metallic filter on detailed shots of your bike's polished parts
2. **Golden Hour Rides**: Apply Sunset Ride to evening ride photos for that perfect warm glow
3. **Night City Cruising**: Night Ride filter makes headlights and street lights pop
4. **Speed Demon**: Add Motion Blur to create dynamic action shots
5. **Rugged Look**: Road Warrior gives that tough, weathered aesthetic

### General Photography

- Start with intensity at 1.0 to see the full effect
- Use Vibrant for landscape and nature photography
- Dramatic filter perfect for moody portraits
- Combine filters by applying one, downloading, re-uploading, and applying another

## 🔧 How It Works

1. **Upload**: Select an image via drag-and-drop or file picker
2. **Choose Filter**: Pick from 18 professional filters across 3 categories
3. **Adjust Intensity**: Fine-tune the effect strength
4. **Apply**: Processing happens in Web Worker (main thread stays responsive!)
5. **Download**: Save your processed masterpiece

## 🎯 Performance

- **Non-Blocking UI**: Guaranteed smooth experience
- **Processing Speed**: 50-500ms depending on image size
- **Memory Efficient**: Uses transferable objects
- **Responsive Test**: Watch the spinner - it proves the UI never freezes!

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main application orchestrator
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── ImageUploader.tsx      # File upload component
│   ├── ImageCanvas.tsx        # Canvas display
│   ├── FilterControls.tsx     # Filter selection UI
│   └── ResponsivenessTest.tsx # Non-blocking proof
├── services/
│   └── ImageProcessorService.ts # Controller layer
├── types/
│   └── index.ts          # TypeScript definitions
└── workers/
    └── imageWorker.ts    # Web Worker code template
```

## 🤝 Contributing

Contributions are welcome! Feel free to add new filters or improve existing ones.

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Tailwind CSS](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
