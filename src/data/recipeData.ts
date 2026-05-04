// src/data/recipeData.ts

export type DoughStyle = 'Poolish' | 'Biga' | 'Sourdough';

/**
 * Defines the core ingredients and ratios for a specific dough style.
 */
interface RecipeIngredients {
  starterRatio: number; // Ratio of starter to flour (e.g., 1:3)
  hydrationRange: [number, number]; // Min/Max % hydration supported by this dough
  saltRange: [number, number]; // Recommended salt range (%)
  // Basic recipe ingredients (in grams or proportions relative to total flour)
  baseIngredients: {
    flourGrams: number;
    waterGrams: number;
    starterGrams: number;
    saltGrams: number;
  };
}

/**
 * Defines the process steps and timings.
 */
interface RecipeSteps {
  name: string;
  description: string;
  durationHours: number; // Primary duration for this step/style
  actionType: 'MIXING' | 'FERMENTATION' | 'SHAPING';
  // Example instruction logic based on style or time passed
  specialInstructions: (state: { hydrationPercentage: number; saltPercentage: number; totalDoughGrams: number }) => string;
}

/**
 * Master data object containing all recipes.
 */
export const recipeData: Record<DoughStyle, {
    description: string;
    defaultDurationHours: number;
    ingredients: RecipeIngredients;
    steps: RecipeSteps[];
}> = {
    Poolish: {
        description: "A pre-ferment using a light, liquid starter. Great for a classic, slightly sweet flavor.",
        defaultDurationHours: 24, // Standard duration
        ingredients: {
            starterRatio: 1, // Example ratio: 1 part starter to X parts flour
            hydrationRange: [75, 85],
            saltRange: [1.5, 2.0],
            baseIngredients: {
                flourGrams: 400, // Base amount for calculation
                waterGrams: 600,
                starterGrams: 100,
                saltGrams: 8,
            }
        },
        steps: [
            {
                name: "Initial Mix & Fermentation",
                description: "Mix the starter, flour, and water to create the pre-ferment. Cover and let it rest.",
                durationHours: 24, // Placeholder duration (will be overwritten by user input)
                actionType: 'FERMENTATION',
                specialInstructions: (state) => `Monitor for optimal bubble activity at ${Math.floor(state.totalDoughGrams * 0.1)}% hydration.`
            },
            {
                name: "Bulk Fermentation",
                description: "Mix the main dough ingredients and allow a long, slow rise.",
                durationHours: 48, // Placeholder duration
                actionType: 'FERMENTATION',
                specialInstructions: (state) => `Perform gentle stretch-and-fold every ${Math.ceil(state.totalDoughGrams / 100)} hours.`
            }
        ]
    },
    Biga: {
        description: "Uses a dry pre-ferment that gives a chewier texture and complex taste.",
        defaultDurationHours: 24,
        ingredients: {
            starterRatio: 0.5, // Example ratio for Biga's stronger structure
            hydrationRange: [65, 75],
            saltRange: [2.0, 3.0],
            baseIngredients: {
                flourGrams: 450,
                waterGrams: 380,
                starterGrams: 50,
                saltGrams: 10,
            }
        },
        steps: [
            {
                name: "Pre-Ferment Mix",
                description: "Mix the initial high-protein flour and water. Let it rest to develop structure.",
                durationHours: 24,
                actionType: 'MIXING',
                specialInstructions: (state) => `Biga requires a robust structure; aim for steady gas production.`
            },
            {
                name: "Final Mix & Rise",
                description: "Combine the pre-ferment with remaining ingredients and allow to proof.",
                durationHours: 24,
                actionType: 'FERMENTATION',
                specialInstructions: (state) => `Monitor for a noticeable increase in volume without excessive gas pocket formation.`
            }
        ]
    },
    Sourdough: {
        description: "Natural starter base, yielding an artisanal crust with unique tanginess.",
        defaultDurationHours: 48, // Sourdough usually requires long ferments
        ingredients: {
            starterRatio: 1,
            hydrationRange: [60, 70],
            saltRange: [2.0, 3.5],
            baseIngredients: {
                flourGrams: 400,
                waterGrams: 350,
                starterGrams: 150, // More starter needed for sourness
                saltGrams: 9,
            }
        },
        steps: [
            {
                name: "Levain Build",
                description: "Build a strong levain culture to ensure consistent acidity.",
                durationHours: 12,
                actionType: 'MIXING',
                specialInstructions: (state) => `Temperature control is vital for Sourdough activity. Keep it stable.`
            },
            {
                name: "Long Fermentation",
                description: "The main dough needs a slow, cold fermentation period to develop complex acids.",
                durationHours: 48,
                actionType: 'FERMENTATION',
                specialInstructions: (state) => `Keep the final proofing at cellar temperature for maximum flavor development.`
            }
        ]
    },
    Direct: {
        description: "A basic dough type placeholder for future expansion.",
        defaultDurationHours: 12,
        ingredients: {
            starterRatio: 0.1, // Minimal starter needed
            hydrationRange: [68, 75],
            saltRange: [2.0, 2.5],
            baseIngredients: {
                flourGrams: 350,
                waterGrams: 300,
                starterGrams: 10,
                saltGrams: 6,
            }
        },
        steps: [
            {
                name: "Mixing & Kneading",
                description: "Standard mix and knead to develop gluten structure.",
                durationHours: 4,
                actionType: 'MIXING',
                specialInstructions: (state) => `Focus on developing maximum elasticity through proper kneading.`
            },
             {
                name: "Resting Period",
                description: "Allow the dough a period of rest before final proofing.",
                durationHours: 8,
                actionType: 'FERMENTATION',
                specialInstructions: (state) => `The resting period should be gradual to prevent collapse.`
            }
        ]
    }
};