const API_BASE_URL = "http://localhost:5000/api"

function getAdminAuthHeaders() {
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  }
}

async function handleResponse(response: Response) {
  if (response.status === 401) {
    if (typeof window !== "undefined") {
      localStorage.removeItem("admin_token")
      localStorage.removeItem("admin_user")
      window.location.href = "/admin-login"
    }
    throw new Error("Unauthorized - Please login")
  }
  if (response.status === 403) {
    throw new Error("Forbidden - Admin access required")
  }
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Unknown error" }))
    throw new Error(error.detail || `HTTP ${response.status}`)
  }
  return response.json()
}

// ========================= USERS =========================
export async function getAllUsers(search?: string, skip = 0, limit = 20) {
  const params = new URLSearchParams()
  if (search) params.append("search", search)
  params.append("skip", skip.toString())
  params.append("limit", limit.toString())

  const response = await fetch(`${API_BASE_URL}/admin/users?${params}`, {
    method: "GET",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

export async function getUserById(userId: number) {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
    method: "GET",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

export async function createUser(data: any) {
  const response = await fetch(`${API_BASE_URL}/admin/users`, {
    method: "POST",
    headers: getAdminAuthHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

export async function updateUser(userId: number, data: any) {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
    method: "PUT",
    headers: getAdminAuthHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

export async function deleteUser(userId: number) {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
    method: "DELETE",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

// ========================= NUTRITION PLANS =========================
export async function createNutritionPlan(data: any) {
  const response = await fetch(`${API_BASE_URL}/admin/nutrition`, {
    method: "POST",
    headers: getAdminAuthHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

export async function getAllNutritionPlans(userId?: number, skip = 0, limit = 20) {
  const params = new URLSearchParams()
  if (userId) params.append("user_id", userId.toString())
  params.append("skip", skip.toString())
  params.append("limit", limit.toString())

  const response = await fetch(`${API_BASE_URL}/admin/nutrition?${params}`, {
    method: "GET",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

export async function updateNutritionPlan(planId: number, data: any) {
  const response = await fetch(`${API_BASE_URL}/admin/nutrition/${planId}`, {
    method: "PUT",
    headers: getAdminAuthHeaders(),
    body: JSON.stringify(data),
  })
  return handleResponse(response)
}

export async function deleteNutritionPlan(planId: number) {
  const response = await fetch(`${API_BASE_URL}/admin/nutrition/${planId}`, {
    method: "DELETE",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

// ========================= DASHBOARD =========================
export async function getDashboardStats() {
  const response = await fetch(`${API_BASE_URL}/admin/stats`, {
    method: "GET",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

// ========================= NOTIFICATIONS =========================
export async function getNotifications(limit = 10, unreadOnly = false) {
  const params = new URLSearchParams()
  params.append("limit", limit.toString())
  if (unreadOnly) params.append("unread_only", "true")

  const response = await fetch(`${API_BASE_URL}/admin/notifications?${params}`, {
    method: "GET",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

export async function getUnreadNotificationCount() {
  const response = await fetch(`${API_BASE_URL}/admin/notifications/unread-count`, {
    method: "GET",
    headers: getAdminAuthHeaders(),
  })
  return handleResponse(response)
}

export async function markNotificationAsRead(notificationId: number) {
  const response = await fetch(`${API_BASE_URL}/admin/notifications/${notificationId}`, {
    method: "PUT",
    headers: getAdminAuthHeaders(),
    body: JSON.stringify({ action: "read" }),
  })
  return handleResponse(response)
}

export async function markAllNotificationsAsRead() {
  const response = await fetch(`${API_BASE_URL}/admin/notifications/1`, {
    method: "PUT",
    headers: getAdminAuthHeaders(),
    body: JSON.stringify({ action: "read-all" }),
  })
  return handleResponse(response)
}
