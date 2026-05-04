import React from 'react';
import { useDoughStore } from '../store/doughStore';

// Component responsible for displaying and handling dynamic settings input based on the selected dough style.
const RecipeSettingsPanel: React.FC = () => {
  const state = useDoughStore();
  const setStyle = useDoughStore(state => state.setStyle);
  const updateDuration = useDoughStore(state => state.updateDuration);

  // Example handler for updating hydration percentage (will need proper input handling)
  const handleHydrationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (!isNaN(value)) {
        // In a full implementation, we would set this via a dedicated setter in the store.
        console.log("Hydration updated:", value);
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2">2. Dough Settings & Parameters</h2>
      
      {/* Basic Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div>
          <label htmlFor="dateOfPlanning" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Date of Planning</label>
          {/* Placeholder for Date Picker */}
          <input type="date" id="dateOfPlanning" className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700" />
        </div>
        <div>
          <label htmlFor="timeOfDay" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Time of Day</label>
          {/* Placeholder for Time Picker */}
          <input type="time" id="timeOfDay" className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700" />
        </div>
        <div>
          <label htmlFor="portions" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Number of Pizza Balls</label>
          {/* Placeholder for Number Input */}
          <input type="number" id="portions" min="1" value={useDoughStore(state => state.portions || '4')} onChange={(e) => console.log('Portions:', e.target.value)} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700" />
        </div>
      </div>

      {/* Advanced Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label htmlFor="hydrationPercentage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Hydration (%)</label>
          <input 
            type="range" 
            id="hydrationPercentage" 
            min="50" 
            max="90" 
            step="1" 
            value={useDoughStore(state => state.hydrationPercentage || 70)} 
            onChange={handleHydrationChange} 
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
          <p className="text-sm text-gray-500 mt-1">Recommended for {state.style} style.</p>
        </div>
        <div>
          <label htmlFor="saltPercentage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Salt Percentage (%)</label>
          {/* Placeholder input */}
          <input type="number" id="saltPercentage" min="1.5" max="5" step="0.1" value={useDoughStore(state => state.saltPercentage || 2)} onChange={(e) => console.log('Salt:', e.target.value)} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700" />
        </div>
        <div>
          <label htmlFor="weightPerBallGrams" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Weight Per Ball (g)</label>
           {/* Placeholder input */}
          <input type="number" id="weightPerBallGrams" min="50" value={useDoughStore(state => state.weightPerBallGrams || 250)} onChange={(e) => console.log('Weight:', e.target.value)} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700" />
        </div>
      </div>

      {/* Duration & Calculations */}
      <div className="p-4 border-t pt-6">
          <h3 className="text-xl font-semibold mb-3">Fermentation Schedule</h3>
          <div className="flex flex-col sm:flex-row gap-8 items-center">
            {/* Duration Control (Handles Poolish/Biga 24h, 48h options) */}
            <div>
                <label htmlFor="durationHours" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Total Fermentation Time</label>
                <select 
                    id="durationHours" 
                    value={useDoughStore(state => state.durationHours || '24')} 
                    onChange={(e) => updateDuration(parseInt(e.target.value))}
                    className="p-2 border rounded bg-gray-50 dark:bg-gray-700"
                >
                    <option value="12">12 Hours (Direct Placeholder)</option>
                    <option value="24">24 Hours (Standard)</option>
                    <option value="36">36 Hours</option>
                    <option value="48">48 Hours (Long Ferment)</option>
                </select>
            </div>

             {/* Calculated Output */}
            <div className="flex-grow bg-indigo-50 dark:bg-gray-700/50 p-3 rounded border border-indigo-200 dark:border-indigo-800">
                <p className="text-sm font-medium text-indigo-800 dark:text-indigo-300">Total Dough Required:</p>
                <p className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">{/* Calculation based on prop/state */} 4 balls * 250g = 1kg</p>
            </div>

          </div>
      </div>
    </div>
  );
};

export default RecipeSettingsPanel;