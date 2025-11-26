export const analyzeFood = async (imageFile) => {
  // Simulated food analysis
  const mockResults = [
    { foodName: "Grilled Chicken Breast", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    { foodName: "Brown Rice", calories: 215, protein: 5, carbs: 45, fat: 1.8 },
    { foodName: "Salad", calories: 50, protein: 2, carbs: 8, fat: 0.5 },
    { foodName: "Pizza Slice", calories: 285, protein: 12, carbs: 36, fat: 10 },
    { foodName: "Apple", calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  ]

  return mockResults[Math.floor(Math.random() * mockResults.length)]
}
