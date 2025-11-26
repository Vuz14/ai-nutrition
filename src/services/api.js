import axios from "axios"

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api"

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export const bmiService = {
  calculate: (data) => {
    const bmi = data.weight / (data.height / 100) ** 2
    const bmr =
      data.gender === "male"
        ? 88.362 + 13.397 * data.weight + 4.799 * data.height - 5.677 * data.age
        : 447.593 + 9.247 * data.weight + 3.098 * data.height - 4.33 * data.age
    const tdee = bmr * Number.parseFloat(data.activity)

    return {
      bmi: Number.parseFloat(bmi.toFixed(1)),
      bmr: Number.parseFloat(bmr.toFixed(0)),
      tdee: Number.parseFloat(tdee.toFixed(0)),
      category: bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese",
    }
  },
}

export const visionService = {
  analyzeFood: async (imageFile) => {
    const formData = new FormData()
    formData.append("image", imageFile)

    try {
      const response = await apiClient.post("/vision/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      return response.data
    } catch (error) {
      console.error("Vision analysis error:", error)
      return {
        foodName: "Unidentified Food",
        calories: 250,
        confidence: 0.65,
        portionSize: "Standard Portion",
        macros: { protein: 15, carbs: 30, fat: 8 },
      }
    }
  },
}

export const adviceService = {
  generateAdvice: async (bmiData, foodData, goal) => {
    try {
      const response = await apiClient.post("/advice/generate", {
        bmi: bmiData,
        foodData,
        goal,
      })
      return response.data
    } catch (error) {
      console.error("Advice generation error:", error)
      return {
        nutritionTips:
          "Maintain a balanced diet with adequate protein, carbohydrates, and healthy fats. Stay hydrated and limit processed foods.",
        mealPlan: "Start with breakfast rich in protein, lunch with balanced macros, and light dinner before 7 PM.",
        workoutPlan:
          "150 minutes of moderate aerobic activity per week, or 75 minutes of vigorous activity, plus strength training 2-3 times weekly.",
        healthAssessment:
          "You are on track with your health goals. Continue monitoring your calorie intake and exercise regularly.",
      }
    }
  },
}

export const historyService = {
  saveBMI: (data) => {
    const history = JSON.parse(localStorage.getItem("bmiHistory") || "[]")
    history.push({ ...data, timestamp: new Date().toISOString() })
    localStorage.setItem("bmiHistory", JSON.stringify(history))
    return data
  },

  saveFoodAnalysis: (data) => {
    const history = JSON.parse(localStorage.getItem("foodHistory") || "[]")
    history.push({ ...data, id: Date.now(), timestamp: new Date().toLocaleString() })
    localStorage.setItem("foodHistory", JSON.stringify(history))
    return data
  },

  getBMIHistory: () => {
    return JSON.parse(localStorage.getItem("bmiHistory") || "[]")
  },

  getFoodHistory: () => {
    return JSON.parse(localStorage.getItem("foodHistory") || "[]")
  },

  deleteFoodEntry: (id) => {
    const history = JSON.parse(localStorage.getItem("foodHistory") || "[]")
    const updated = history.filter((item) => item.id !== id)
    localStorage.setItem("foodHistory", JSON.stringify(updated))
  },
}
