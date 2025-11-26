"use client"

import { useState, useCallback } from "react"
import { type HealthMetrics, calculateBMI, calculateTDEE } from "@/lib/services/bmiService"

export function useBMI() {
  const [metrics, setMetrics] = useState<HealthMetrics>({
    age: 25,
    gender: "male",
    height: 175,
    weight: 70,
    activityLevel: "moderate",
    goal: "maintain",
  })

  const [bmi, setBMI] = useState<number | null>(null)
  const [tdee, setTDEE] = useState<number | null>(null)
  const [history, setHistory] = useState<any[]>([])

  const calculateMetrics = useCallback(() => {
    const newBMI = calculateBMI(metrics.height, metrics.weight)
    const newTDEE = calculateTDEE(metrics)

    setBMI(newBMI)
    setTDEE(newTDEE)

    // Save to history
    const entry = {
      date: new Date().toLocaleDateString(),
      bmi: newBMI,
      tdee: newTDEE,
      weight: metrics.weight,
    }

    setHistory((prev) => [entry, ...prev].slice(0, 30))
    localStorage.setItem("bmi-history", JSON.stringify([entry, ...history].slice(0, 30)))
  }, [metrics, history])

  return { metrics, setMetrics, bmi, tdee, history, calculateMetrics }
}
