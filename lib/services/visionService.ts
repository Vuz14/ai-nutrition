export interface FoodAnalysis {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  confidence: number
  description: string
}

// Simulated food database for demo
const foodDatabase: Record<string, FoodAnalysis> = {
  pizza: {
    name: "Pizza Slice",
    calories: 285,
    protein: 12,
    carbs: 36,
    fat: 10,
    confidence: 0.95,
    description: "Typical pizza slice with cheese and tomato sauce",
  },
  salad: {
    name: "Mixed Salad",
    calories: 120,
    protein: 8,
    carbs: 15,
    fat: 3,
    confidence: 0.88,
    description: "Fresh mixed greens with vegetables",
  },
  rice: {
    name: "Cooked Rice",
    calories: 206,
    protein: 4,
    carbs: 45,
    fat: 0.3,
    confidence: 0.92,
    description: "White/brown rice portion",
  },
  chicken: {
    name: "Grilled Chicken",
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    confidence: 0.94,
    description: "Grilled chicken breast",
  },
  burger: {
    name: "Hamburger",
    calories: 354,
    protein: 18,
    carbs: 33,
    fat: 17,
    confidence: 0.91,
    description: "Standard hamburger with bun",
  },
}

export async function analyzeFood(imageFile: File): Promise<FoodAnalysis> {
  // Simulated analysis - in production this would call backend API
  return new Promise((resolve) => {
    setTimeout(() => {
      const foodNames = Object.keys(foodDatabase)
      const randomFood = foodNames[Math.floor(Math.random() * foodNames.length)]
      const analysis = foodDatabase[randomFood]
      // Add some variance
      analysis.calories = analysis.calories + Math.floor((Math.random() - 0.5) * 50)
      resolve(analysis)
    }, 1500)
  })
}
