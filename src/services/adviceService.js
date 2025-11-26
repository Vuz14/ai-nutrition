export const generateAdvice = (bmiData, foodData, goal) => {
  const calorieIntake = foodData.reduce((sum, item) => sum + item.calories, 0)
  const remainingCalories = bmiData.tdee - calorieIntake

  const nutritionTips = (() => {
    if (goal === "lose") {
      return "Focus on high-protein foods to maintain muscle mass while in a caloric deficit. Include plenty of vegetables and whole grains. Avoid sugary drinks and processed foods."
    } else if (goal === "gain") {
      return "Eat in a caloric surplus with nutrient-dense foods. Include healthy fats and lean proteins. Consider eating 5-6 smaller meals throughout the day."
    } else {
      return "Maintain balanced macronutrients across all meals. Include variety from all food groups. Stay consistent with your eating habits."
    }
  })()

  const mealPlan = (() => {
    if (goal === "lose") {
      return "Breakfast: Oatmeal with berries and protein powder (350 cal) | Lunch: Grilled chicken with vegetables (400 cal) | Snack: Greek yogurt (100 cal) | Dinner: Salmon with sweet potato (450 cal)"
    } else if (goal === "gain") {
      return "Breakfast: Pancakes with peanut butter and eggs (600 cal) | Mid-morning: Protein shake with oats (400 cal) | Lunch: Pasta with beef (700 cal) | Snack: Nuts and dried fruit (300 cal) | Dinner: Rice with chicken (600 cal)"
    } else {
      return "Breakfast: Eggs with toast (350 cal) | Lunch: Balanced meal with protein and carbs (450 cal) | Snack: Fruit or nuts (150 cal) | Dinner: Grilled protein with sides (450 cal)"
    }
  })()

  const workoutPlan = (() => {
    if (goal === "lose") {
      return "Monday/Wednesday/Friday: 30 min cardio + 20 min strength training | Tuesday/Thursday: 45 min moderate cardio | Weekend: Active recovery or light stretching"
    } else if (goal === "gain") {
      return "Monday: Chest and triceps | Tuesday: Back and biceps | Wednesday: Legs | Thursday: Shoulders | Friday: Full body | Saturday/Sunday: Rest or light activity"
    } else {
      return "Monday/Wednesday/Friday: 30 min moderate cardio + 20 min strength | Tuesday/Thursday: 30 min yoga or stretching | Weekend: Active leisure"
    }
  })()

  const healthAssessment = `Based on your BMI of ${bmiData.bmi}, you are classified as ${bmiData.category}. Your daily caloric needs are approximately ${Math.round(bmiData.tdee)} calories. ${remainingCalories > 0 ? `You have ${Math.round(remainingCalories)} calories remaining today.` : "You have exceeded your daily caloric goal."}`

  return {
    nutritionTips,
    mealPlan,
    workoutPlan,
    healthAssessment,
  }
}
