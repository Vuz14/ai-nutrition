"use client"

import { useState, useCallback } from "react"
import { type FoodAnalysis, analyzeFood } from "@/lib/services/visionService"

export function useVision() {
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<FoodAnalysis[]>([])

  const analyzeFoodImage = useCallback(
    async (file: File) => {
      setLoading(true)
      setError(null)

      try {
        const result = await analyzeFood(file)
        setAnalysis(result)

        // Save to history
        setHistory((prev) => [result, ...prev].slice(0, 20))
        localStorage.setItem("food-history", JSON.stringify([result, ...history].slice(0, 20)))
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to analyze food")
      } finally {
        setLoading(false)
      }
    },
    [history],
  )

  return { analysis, loading, error, history, analyzeFoodImage }
}
