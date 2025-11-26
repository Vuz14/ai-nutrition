"use client"

import { useState, useCallback } from "react"
import { generateAdvice, type AdviceData } from "@/lib/services/adviceService"

export function useAdvice() {
  const [advice, setAdvice] = useState<AdviceData | null>(null)
  const [loading, setLoading] = useState(false)

  const getAdvice = useCallback((bmi: number, tdee: number, goal: string) => {
    setLoading(true)

    // Simulate async operation
    setTimeout(() => {
      const generatedAdvice = generateAdvice(bmi, tdee, goal)
      setAdvice(generatedAdvice)
      localStorage.setItem("health-advice", JSON.stringify(generatedAdvice))
      setLoading(false)
    }, 1000)
  }, [])

  return { advice, loading, getAdvice }
}
