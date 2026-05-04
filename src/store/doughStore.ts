import { create } from 'zustand';

interface DoughState {
  style: 'Poolish' | 'Biga' | 'Sourdough' | 'Direct' | null;
  dateOfPlanning: Date | null;
  timeOfDay: string | null; // HH:MM format
  portions: number | null;
  weightPerBallGrams: number | null;
  hydrationPercentage: number | null;
  saltPercentage: number | null;
  durationHours: number | null; // Total fermentation duration in hours (defaulting to 24h)

  isDarkMode: boolean;
  saveState: () => void;
}

  durationHours: number | null; // Total fermentation duration in hours (defaulting to 24h)
const initialDuration = 24;

// Add actions to handle style change and duration updates
(set, get) => ({
    style: null,
    dateOfPlanning: null,
    timeOfDay: null,
    portions: null,
    weightPerBallGrams: null,
    hydrationPercentage: null,
    saltPercentage: null,
    durationHours: initialDuration, // Initialize with default 24h duration
    isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,

    setStyle: (newStyle: DoughState['style']) => {
        // Logic to reset certain values when changing style
        const baseState = get();
        let newDuration;
        if (newStyle === 'Poolish') {
            newDuration = 24; // Default Poolish duration
        } else if (newStyle === 'Biga') {
             // Biga might need more complex logic, default to a standard value for now.
            newDuration = 24; 
        } else if (newStyle === 'Direct') {
            // Placeholder default for Direct style
            set({ style: newStyle, durationHours: 12 }); 
        } else {
            newDuration = null;
        }

        set({ style: newStyle, durationHours: newDuration });
    },

    updateDuration: (hours: number) => set({ durationHours: hours }),
// ... other setters like setDateOfPlanning, setTimeOfDay, etc. will be added later
    saveState: () => {
        const state = get();
        localStorage.setItem('pizzaDoughSession', JSON.stringify(state));
    },
}))