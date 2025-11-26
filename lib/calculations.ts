export const calculateBMI = (weight: number, height: number) => {
  return weight / (height / 100) ** 2
}

export const calculateBMR = (weight: number, height: number, age: number, gender: string) => {
  if (gender === "male") {
    return 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
  } else {
    return 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age
  }
}

export const calculateTDEE = (bmr: number, activityLevel: number) => {
  return bmr * activityLevel
}

export const calculateBMIData = (formData: any) => {
  const bmi = calculateBMI(Number.parseFloat(formData.weight), Number.parseFloat(formData.height))
  const bmr = calculateBMR(
    Number.parseFloat(formData.weight),
    Number.parseFloat(formData.height),
    Number.parseInt(formData.age),
    formData.gender,
  )
  const tdee = calculateTDEE(bmr, Number.parseFloat(formData.activity))

  return {
    bmi: Number.parseFloat(bmi.toFixed(1)),
    bmr: Number.parseFloat(bmr.toFixed(0)),
    tdee: Number.parseFloat(tdee.toFixed(0)),
    category: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese",
  }
}

export const generateAdvice = (bmiData: any, foodData: any[], goal: string) => {
  const calorieIntake = foodData.reduce((sum, item) => sum + item.calories, 0)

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

  const healthAssessment = `Based on your BMI of ${bmiData.bmi}, you are classified as ${bmiData.category}. Your daily caloric needs are approximately ${Math.round(bmiData.tdee)} calories. ${calorieIntake > 0 ? `You have logged ${calorieIntake} calories so far.` : "Start logging your meals to track progress."}`

  return {
    nutritionTips,
    mealPlan,
    workoutPlan,
    healthAssessment,
  }
}

export const getMockFoodAnalysis = () => {
  const mockResults = [
    { foodName: "Grilled Chicken Breast", calories: 165, protein: 31, carbs: 0, fat: 3.6, confidence: 0.92 },
    { foodName: "Brown Rice", calories: 215, protein: 5, carbs: 45, fat: 1.8, confidence: 0.88 },
    { foodName: "Garden Salad", calories: 50, protein: 2, carbs: 8, fat: 0.5, confidence: 0.85 },
    { foodName: "Pizza Slice", calories: 285, protein: 12, carbs: 36, fat: 10, confidence: 0.9 },
    { foodName: "Apple", calories: 95, protein: 0.5, carbs: 25, fat: 0.3, confidence: 0.95 },
  ]
  return mockResults[Math.floor(Math.random() * mockResults.length)]
}
