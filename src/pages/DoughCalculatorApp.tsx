import React, { useEffect } from 'react';
import DoughStyleSelector from '../components/DoughStyleSelector';
import RecipeSettingsPanel from '../components/RecipeSettingsPanel';
import ToppingsSection from '../components/ToppingsSection'; // Import the new section
import { useDoughStore } from '../store/doughStore';

const DoughCalculatorApp: React.FC = () => {
  // Initialize state and access saveState action
  const state = useDoughStore();
  const saveState = useDoughStore(state => state.saveState);

  // 1. Persistence Hook: Auto-save whenever any state changes
  useEffect(() => {
    window.addEventListener('storage', () => {
        if (localStorage.getItem('pizzaDoughSession')) {
            const savedState = JSON.parse(localStorage.getItem('pizzaDoughSession')!);
            // In a real app, we would need logic here to update the state based on saved data 
            console.log("App loaded from local storage.");
        }
    });

    // Set up an interval to save state periodically (or use event listeners for specific inputs)
    const saveInterval = setInterval(() => {
      saveState();
    }, 5000); // Save every 5 seconds

    return () => clearInterval(saveInterval);
  }, [saveState]);


  // 2. Instructions Logic Placeholder: This is where the real-time calculations happen
  const generateInstructions = (state: DoughState) => {
    if (!state.style || !state.dateOfPlanning || !state.durationHours) return "Please complete the dough style, date, and duration fields to see detailed instructions.";

    let titleColor = state.style === 'Poolish' ? 'text-blue-600 dark:text-blue-400' : 
                        state.style === 'Biga' ? 'text-yellow-600 dark:text-yellow-400' : 
                        state.style === 'Sourdough' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';

    let instructions = `## 📜 Real-Time Recipe Instructions for <span class="${titleColor}">${state.style}</span> Dough\n`;
    instructions += `**Planning Details:** Planned Start: ${new Date(state.dateOfPlanning!.getTime()).toLocaleDateString()} at ${state.timeOfDay || 'TBD'}. Total Duration: ${state.durationHours || '24'} hours.\n`;

    // Dynamic instruction content based on state
    if (parseFloat(state.hydrationPercentage!) > 75) {
        instructions += `**⚠️ Hydration Warning:** This is a high-hydration dough (${state.hydrationPercentage}%). Use gentle handling and consider stretch-and-fold techniques instead of aggressive kneading.\n`;
    }

    // Step 1: Initial Mix/Fermentation
    let fermentationInstruction = '';
    if (state.style === 'Poolish') {
        fermentationInstruction = `The initial poolish mixture requires careful monitoring for peak activity between hours ${Math.floor(state.durationHours * 0.25)} and ${Math.floor(state.durationHours * 0.35)}.`;
    } else if (state.style === 'Biga') {
        fermentationInstruction = `The Biga requires a dry environment for optimal rise. Monitor the dough until it shows significant expansion, usually around the halfway mark of your total fermentation time.`;
    } else if (state.style === 'Sourdough') {
         fermentationInstruction = `Be mindful of the sourdough starter's unique activity curve. The primary focus should be on temperature stability during the long ferment period.`;
    } else if (state.style === 'Direct') {
        fermentationInstruction = `Placeholder instruction for Direct dough type. General advice: Maintain a steady, cool environment for best results.`;
    }

    instructions += `\n**Phase 1: Initial Fermentation (${state.durationHours || '24'} Hours)**\n`;
    instructions += `*   **Focus:** ${fermentationInstruction}\n`;
    
    // Step 2: Shaping/Final proofing
    instructions += `\n**Phase 2: Final Proofing & Baking Preparation**\n`;
    instructions += `*   Ensure the ambient temperature remains consistent. The target dough weight is calculated at ${(state.portions! || 4) * (state.weightPerBallGrams! / 1000)).toFixed(2)} kg.\n`;

    return instructions;
  };

  const instructions = generateInstructions(state);


  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8">
      <header className="mb-8 border-b pb-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-red-600 dark:text-red-400">🍕 Pizza Dough Calculator</h1>
        <div className='flex space-x-4'>
            {/* Placeholder for Dark Mode Toggle */}
            <button onClick={() => console.log('Toggle Theme')} className="p-2 border rounded bg-gray-100 dark:bg-gray-800">Theme</button>
            {/* Placeholder for Wake Lock Toggle */}
             <button onClick={() => console.log('Toggle WakeLock')} className="p-2 border rounded bg-gray-100 dark:bg-gray-800">Wake Lock</button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Column 1 & 2: Input Forms */}
        <div className="lg:col-span-2 space-y-8">
          {/* Dough Style Selection (Step 1) */}
          <DoughStyleSelector />

          {/* Settings Panel (Step 2) */}
          <RecipeSettingsPanel />

          {/* Toppings Section (Integrated Feature) */}
           <ToppingsSection />

        </div>
        
        {/* Column 3: Real-time Instructions */}
        <div className="lg:col-span-1 sticky top-8">
          <div className="p-6 bg-white dark:bg-gray-900 rounded-lg shadow border-l-4 border-red-500">
            <h2 className="text-xl font-bold mb-4">Recipe Output</h2>
            {/* Displaying the generated instructions */}
            <pre className="whitespace-pre-wrap text-sm dark:text-gray-300">{instructions}</pre>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DoughCalculatorApp;