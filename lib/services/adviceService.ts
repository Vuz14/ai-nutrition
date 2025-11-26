export interface AdviceData {
  nutrition: string[]
  meals: MealPlan[]
  exercise: ExercisePlan[]
}

export interface MealPlan {
  time: string
  meal: string
  description: string
  calories: number
}

export interface ExercisePlan {
  day: string
  activity: string
  duration: number
  intensity: "light" | "moderate" | "intense"
}

export function generateAdvice(bmi: number, tdee: number, goal: string): AdviceData {
  const nutritionTips = [
    "Drink at least 8-10 glasses of water daily",
    "Include lean proteins in every meal",
    "Add plenty of vegetables to your diet",
    "Limit processed foods and added sugars",
    "Eat whole grains instead of refined carbs",
    "Include healthy fats like avocado and nuts",
    "Maintain consistent meal times",
  ]

  const mealPlans: MealPlan[] = [
    { time: "7:00 AM", meal: "Breakfast", description: "Oatmeal with berries and almonds", calories: 350 },
    { time: "10:00 AM", meal: "Snack", description: "Greek yogurt with honey", calories: 150 },
    { time: "1:00 PM", meal: "Lunch", description: "Grilled chicken with quinoa and veggies", calories: 550 },
    { time: "4:00 PM", meal: "Snack", description: "Apple with peanut butter", calories: 200 },
    { time: "7:00 PM", meal: "Dinner", description: "Baked salmon with sweet potato", calories: 600 },
  ]

  const exercisePlans: ExercisePlan[] = [
    { day: "Monday", activity: "Strength Training", duration: 45, intensity: "intense" },
    { day: "Tuesday", activity: "Cardio (Jogging)", duration: 30, intensity: "moderate" },
    { day: "Wednesday", activity: "Yoga", duration: 60, intensity: "light" },
    { day: "Thursday", activity: "Strength Training", duration: 45, intensity: "intense" },
    { day: "Friday", activity: "HIIT Training", duration: 30, intensity: "intense" },
    { day: "Saturday", activity: "Sports", duration: 60, intensity: "moderate" },
    { day: "Sunday", activity: "Rest Day", duration: 0, intensity: "light" },
  ]

  return {
    nutrition: nutritionTips,
    meals: mealPlans,
    exercise: exercisePlans,
  }
}
