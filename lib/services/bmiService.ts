export interface HealthMetrics {
  age: number
  gender: "male" | "female"
  height: number
  weight: number
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "veryActive"
  goal: "lose" | "maintain" | "gain"
}

export function calculateBMI(height: number, weight: number): number {
  // height in cm, weight in kg
  const heightInMeters = height / 100
  return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10
}

export function getBMICategory(bmi: number): { category: string; color: string } {
  if (bmi < 18.5) return { category: "Underweight", color: "text-blue-500" }
  if (bmi < 25) return { category: "Normal Weight", color: "text-green-500" }
  if (bmi < 30) return { category: "Overweight", color: "text-yellow-500" }
  return { category: "Obese", color: "text-red-500" }
}

export function calculateTDEE(metrics: HealthMetrics): number {
  // BMR calculation using Mifflin-St Jeor
  let bmr: number
  const { age, gender, height, weight } = metrics

  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161
  }

  const activityFactors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
  }

  const tdee = bmr * activityFactors[metrics.activityLevel]

  // Adjust for goal
  if (metrics.goal === "lose") return tdee - 500
  if (metrics.goal === "gain") return tdee + 500
  return tdee
}

export function getHealthRecommendation(bmi: number): string {
  if (bmi < 18.5) {
    return "Consider gaining weight with a balanced diet and strength training program"
  }
  if (bmi < 25) {
    return "Great! Maintain your current weight with regular exercise and healthy eating"
  }
  if (bmi < 30) {
    return "Consider a mild caloric deficit and regular cardio to reach a healthy weight"
  }
  return "Consider consulting with a healthcare professional for a personalized plan"
}
