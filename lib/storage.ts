export const storageService = {
  saveBMI: (data: any) => {
    if (typeof window === "undefined") return data
    const history = JSON.parse(localStorage.getItem("bmiHistory") || "[]")
    history.push({ ...data, timestamp: new Date().toISOString() })
    localStorage.setItem("bmiHistory", JSON.stringify(history))
    return data
  },

  saveFoodAnalysis: (data: any) => {
    if (typeof window === "undefined") return data
    const history = JSON.parse(localStorage.getItem("foodHistory") || "[]")
    history.push({ ...data, id: Date.now(), timestamp: new Date().toLocaleString() })
    localStorage.setItem("foodHistory", JSON.stringify(history))
    return data
  },

  getBMIHistory: () => {
    if (typeof window === "undefined") return []
    return JSON.parse(localStorage.getItem("bmiHistory") || "[]")
  },

  getFoodHistory: () => {
    if (typeof window === "undefined") return []
    return JSON.parse(localStorage.getItem("foodHistory") || "[]")
  },

  deleteFoodEntry: (id: number) => {
    if (typeof window === "undefined") return
    const history = JSON.parse(localStorage.getItem("foodHistory") || "[]")
    const updated = history.filter((item: any) => item.id !== id)
    localStorage.setItem("foodHistory", JSON.stringify(updated))
  },
}
