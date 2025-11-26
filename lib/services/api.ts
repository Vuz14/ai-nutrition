const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

function clearAuthAndRedirect() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user")
    window.location.href = "/login"
  }
}

function getAuthHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
  if (token) {
    console.log("[v0] Using token from localStorage:", token.substring(0, 20) + "...")
  } else {
    console.log("[v0] No token found in localStorage")
  }
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

// Auth APIs
export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
  if (!response.ok) throw new Error("Login failed")
  const data = await response.json()
  console.log("[v0] Login successful, saving token:", data.access_token.substring(0, 20) + "...")
  localStorage.setItem("auth_token", data.access_token)
  localStorage.setItem("user", JSON.stringify(data.user))
  return data
}

export async function registerUser(email: string, password: string, full_name: string) {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, full_name }),
  })
  if (!response.ok) throw new Error("Registration failed")
  const data = await response.json()
  console.log("[v0] Registration successful, saving token:", data.access_token.substring(0, 20) + "...")
  localStorage.setItem("auth_token", data.access_token)
  localStorage.setItem("user", JSON.stringify(data.user))
  return data
}

// User APIs
export async function getUserProfile() {
  const response = await fetch(`${API_BASE_URL}/api/users/me`, {
    method: "GET",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

export async function updateUserProfile(data: any) {
  const response = await fetch(`${API_BASE_URL}/api/users/me`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

// BMI APIs
export async function calculateBMI(
  age: number,
  gender: string,
  height: number,
  weight: number,
  activity_level: string,
) {
  const response = await fetch(`${API_BASE_URL}/api/bmi/calculate`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ age, gender, height, weight, activity_level }),
  })
  return handleResponse(response)
}

export async function getBMIHistory() {
  const response = await fetch(`${API_BASE_URL}/api/bmi/history`, {
    method: "GET",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

export async function getLatestBMI() {
  const response = await fetch(`${API_BASE_URL}/api/bmi/history/latest`, {
    method: "GET",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

// Nutrition APIs
export async function getNutritionAdvice(
  age: number,
  gender: string,
  height: number,
  weight: number,
  activity_level: string,
  goal: string,
  bmi: number,
) {
  const response = await fetch(`${API_BASE_URL}/api/nutrition/advice`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ age, gender, height, weight, activity_level, goal, bmi }),
  })
  return handleResponse(response)
}

export async function updateNutritionAdvice(
  adviceId: number,
  updates: {
    advice_text?: string
    meal_plan?: string
    workout_plan?: string
    health_analysis?: string
    recommended_calories?: number
  },
) {
  const response = await fetch(`${API_BASE_URL}/api/nutrition/advice/${adviceId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(updates),
  })
  return handleResponse(response)
}

export async function deleteNutritionAdvice(adviceId: number) {
  const response = await fetch(`${API_BASE_URL}/api/nutrition/advice/${adviceId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

export async function getAdviceHistory() {
  const response = await fetch(`${API_BASE_URL}/api/nutrition/advice/history`, {
    method: "GET",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

// Food APIs
export async function analyzeFoodImage(imageFile: File) {
  const formData = new FormData()
  formData.append("file", imageFile)

  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
  const response = await fetch(`${API_BASE_URL}/api/food/analyze`, {
    method: "POST",
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: formData,
  })
  return handleResponse(response)
}

export async function getFoodHistory() {
  const response = await fetch(`${API_BASE_URL}/api/food/history`, {
    method: "GET",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

export async function saveMealToDailyPlan(mealData: {
  food_name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  quantity?: number
  unit?: string
}) {
  const response = await fetch(`${API_BASE_URL}/api/food/daily-meals`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(mealData),
  })
  return handleResponse(response)
}

export async function getDailyMeals(date?: string) {
  const dateParam = date ? `?date=${date}` : ""
  const response = await fetch(`${API_BASE_URL}/api/food/daily-meals${dateParam}`, {
    method: "GET",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

export async function updateDailyMeal(
  mealId: number,
  updates: {
    quantity?: number
    calories?: number
    protein?: number
    carbs?: number
    fat?: number
  },
) {
  const response = await fetch(`${API_BASE_URL}/api/food/daily-meals/${mealId}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(updates),
  })
  return handleResponse(response)
}

export async function deleteDailyMeal(mealId: number) {
  const response = await fetch(`${API_BASE_URL}/api/food/daily-meals/${mealId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  })
  return handleResponse(response)
}

export async function checkBackendHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: "GET",
    })
    return response.ok
  } catch {
    return false
  }
}

async function handleResponse(response: Response) {
  if (response.status === 401) {
    console.log("[v0] JWT token invalid or expired, clearing auth")
    clearAuthAndRedirect()
    throw new Error("Session expired. Please login again.")
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Unknown error" }))
    throw new Error(error.detail || `HTTP ${response.status}`)
  }
  return response.json()
}
