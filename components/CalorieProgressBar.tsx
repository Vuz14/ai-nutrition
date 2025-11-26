"use client"

import { useMemo } from "react"

interface CalorieProgressBarProps {
  consumed: number
  recommended: number
}

export default function CalorieProgressBar({ consumed, recommended }: CalorieProgressBarProps) {
  const percentage = useMemo(() => {
    if (recommended === 0) return 0
    return Math.min((consumed / recommended) * 100, 100)
  }, [consumed, recommended])

  const remaining = Math.max(recommended - consumed, 0)
  const isOverLimit = consumed > recommended

  return (
    <div className="w-full">
      <div className="mb-4 flex justify-between items-end">
        <div>
          <p className="text-sm text-gray-600 font-medium">Daily Progress</p>
          <p className="text-3xl font-bold text-gray-900">{consumed}</p>
          <p className="text-xs text-gray-500">of {recommended} kcal</p>
        </div>
        <div className="text-right">
          <p className={`text-2xl font-bold ${isOverLimit ? "text-red-600" : "text-green-600"}`}>
            {isOverLimit ? "+" : ""}
            {isOverLimit ? consumed - recommended : remaining}
          </p>
          <p className="text-xs text-gray-600">{isOverLimit ? "over limit" : "remaining"}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isOverLimit ? "bg-red-500" : "bg-gradient-to-r from-green-400 to-blue-500"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Percentage Label */}
      <p className="text-center text-xs text-gray-600 mt-2">{Math.round(percentage)}% of daily goal</p>
    </div>
  )
}
