import React from 'react';
import { useDoughStore } from './doughStore';

type DoughStyle = 'Poolish' | 'Biga' | 'Sourdough' | 'Direct';

const doughStyles: Array<{ name: string; description: string; style: DoughStyle }> = [
  { name: 'Poolish', description: 'Pre-ferment using a light, liquid starter. Great for a classic, slightly sweet flavor.', style: 'Poolish' },
  { name: 'Biga', description: 'Uses a dry pre-ferment that gives a chewier texture and complex taste.', style: 'Biga' },
  { name: 'Sourdough', description: 'Natural starter base, yielding an artisanal crust with unique tanginess.', style: 'Sourdough' },
  { name: 'Direct', description: 'A placeholder for future dough type selection.', style: 'Direct' }, // New Style Added
];

const DoughStyleSelector: React.FC = () => {
  const setStyle = useDoughStore(state => state.setStyle);
  const currentStyle = useDoughStore(state => state.style);

  // Handle style selection change
  const handleStyleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newStyle = event.target.value as DoughStyle;
    setStyle(newStyle);
  };

  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-3">1. Choose Dough Style</h2>
      <select 
        onChange={handleStyleChange}
        value={currentStyle || ''}
        className="w-full p-2 border rounded bg-white dark:bg-gray-700"
      >
        <option value="" disabled>Select a dough style</option>
        {doughStyles.map((d) => (
          <option key={d.style} value={d.style}>
            {d.name} - {d.description}
          </option>
        ))}
      </select>

      {/* Display specific time/duration options based on style */}
      {currentStyle && (
        <div className="mt-4 p-3 border rounded bg-blue-50 dark:bg-gray-700">
            <h3 className="text-lg font-medium mb-2">{doughStyles.find(d => d.style === currentStyle)?.name} Details:</h3>
            
            {/* Duration options for Poolish and Biga */}
            {(currentStyle === 'Poolish' || currentStyle === 'Biga') && (
                <div className="flex gap-4 mt-2">
                    <label className="flex items-center space-x-2 text-sm">
                        <input type="radio" name="duration" value="1" /> 
                        <span>< 24h (Default)</span>
                    </label>
                     <label className="flex items-center space-x-2 text-sm">
                        <input type="radio" name="duration" value="2" /> 
                        <span>Next Day (>24h)</span>
                    </label>
                     <label className="flex items-center space-x-2 text-sm">
                        <input type="radio" name="duration" value="3" /> 
                        <span>Two Days (48h)</span>
                    </label>
                </div>
            )}

             {/* Placeholder for future style logic */}
            {currentStyle === 'Direct' && (
                 <p className="text-sm text-yellow-700 dark:text-yellow-300">Future functionality placeholder.</p>
            )}
        </div>
      )}
    </div>
  );
};

export default DoughStyleSelector;