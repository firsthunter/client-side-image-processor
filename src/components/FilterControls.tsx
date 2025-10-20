/**
 * View Layer - Filter Controls Component
 * Provides UI for selecting filters and adjusting intensity
 */

'use client';

import { FilterType } from '@/types';
import React from 'react';

interface FilterControlsProps {
  selectedFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  intensity: number;
  onIntensityChange: (intensity: number) => void;
  onApply: () => void;
  disabled?: boolean;
  hasImage: boolean;
}

interface FilterOption {
  value: FilterType;
  label: string;
  hasIntensity: boolean;
  icon: string;
}

interface FilterCategory {
  name: string;
  emoji: string;
  filters: FilterOption[];
}

const filterCategories: FilterCategory[] = [
  {
    name: 'Classic',
    emoji: '🎨',
    filters: [
      { value: 'pixelate', label: 'Pixelate', hasIntensity: true, icon: '🔲' },
      { value: 'sepia', label: 'Sepia', hasIntensity: true, icon: '🌅' },
      { value: 'grayscale', label: 'Grayscale', hasIntensity: false, icon: '⚫' },
      { value: 'invert', label: 'Invert', hasIntensity: false, icon: '🔄' },
      { value: 'blur', label: 'Blur', hasIntensity: true, icon: '💫' },
    ],
  },
  {
    name: 'Trendy',
    emoji: '✨',
    filters: [
      { value: 'vintage', label: 'Vintage', hasIntensity: true, icon: '📷' },
      { value: 'vibrant', label: 'Vibrant', hasIntensity: true, icon: '🌈' },
      { value: 'cool', label: 'Cool', hasIntensity: true, icon: '❄️' },
      { value: 'warm', label: 'Warm', hasIntensity: true, icon: '🔥' },
      { value: 'dramatic', label: 'Dramatic', hasIntensity: true, icon: '⚡' },
      { value: 'neon', label: 'Neon', hasIntensity: true, icon: '💡' },
      { value: 'cyberpunk', label: 'Cyberpunk', hasIntensity: true, icon: '🌃' },
    ],
  },
  {
    name: 'Biker Edition',
    emoji: '🏍️',
    filters: [
      { value: 'chrome', label: 'Chrome', hasIntensity: true, icon: '✨' },
      { value: 'sunset-ride', label: 'Sunset Ride', hasIntensity: true, icon: '🌇' },
      { value: 'nightride', label: 'Night Ride', hasIntensity: true, icon: '🌙' },
      { value: 'motion-blur', label: 'Motion Blur', hasIntensity: true, icon: '💨' },
      { value: 'road-warrior', label: 'Road Warrior', hasIntensity: true, icon: '🛣️' },
      { value: 'metallic', label: 'Metallic', hasIntensity: true, icon: '🔩' },
    ],
  },
];

// Flatten all filters for easier lookup
const allFilters = filterCategories.flatMap(cat => cat.filters);

export const FilterControls: React.FC<FilterControlsProps> = ({
  selectedFilter,
  onFilterChange,
  intensity,
  onIntensityChange,
  onApply,
  disabled = false,
  hasImage,
}) => {
  const currentFilter = allFilters.find(f => f.value === selectedFilter);
  const showIntensity = currentFilter?.hasIntensity;

  return (
    <div className="w-full space-y-6">
      {/* Filter Categories */}
      {filterCategories.map((category) => (
        <div key={category.name} className="space-y-3">
          {/* Category Header */}
          <div className="flex items-center gap-2 pb-2 border-b-2 border-gray-200">
            <span className="text-2xl">{category.emoji}</span>
            <h3 className="text-lg font-bold text-gray-800">{category.name}</h3>
            <span className="text-xs text-gray-500 ml-auto">
              {category.filters.length} filters
            </span>
          </div>

          {/* Filter Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {category.filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => onFilterChange(filter.value)}
                disabled={disabled || !hasImage}
                className={`
                  px-3 py-2.5 rounded-lg text-xs font-medium
                  transition-all duration-200 flex items-center justify-center gap-1.5
                  ${selectedFilter === filter.value
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105 ring-2 ring-blue-400'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-400'
                  }
                  ${disabled || !hasImage
                    ? 'opacity-50 cursor-not-allowed'
                    : 'cursor-pointer hover:shadow-md hover:scale-102'
                  }
                `}
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Intensity Slider */}
      {showIntensity && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
          <label className="block text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>🎚️</span>
            <span>Intensity:</span>
            <span className="ml-auto text-lg text-blue-600">{intensity}</span>
          </label>
          <input
            type="range"
            min={
              selectedFilter === 'pixelate' || selectedFilter === 'motion-blur' ? 1 :
              selectedFilter === 'blur' ? 1 : 0
            }
            max={
              selectedFilter === 'pixelate' ? 50 :
              selectedFilter === 'motion-blur' ? 30 :
              selectedFilter === 'blur' ? 20 :
              selectedFilter === 'dramatic' || selectedFilter === 'vibrant' ? 2 : 1
            }
            step={
              selectedFilter === 'pixelate' || selectedFilter === 'motion-blur' || selectedFilter === 'blur' ? 1 : 0.1
            }
            value={intensity}
            onChange={(e) => onIntensityChange(parseFloat(e.target.value))}
            disabled={disabled || !hasImage}
            aria-label="Filter intensity"
            className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-purple-600 transition-all"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Subtle</span>
            <span>Intense</span>
          </div>
        </div>
      )}

      {/* Apply Button */}
      <button
        onClick={onApply}
        disabled={disabled || !hasImage}
        className={`
          w-full py-4 px-6 rounded-lg font-semibold text-lg
          transition-all duration-200 transform
          ${disabled || !hasImage
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-xl hover:scale-105 active:scale-95'
          }
        `}
      >
        {disabled ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Processing...
          </span>
        ) : (
          '🎨 Apply Filter'
        )}
      </button>
    </div>
  );
};
