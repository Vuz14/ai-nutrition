"use client"

import { useMemo } from "react"

export default function NutritionSummary({ bmiData, foodData }: { bmiData: any; foodData: any[] }) {
  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "text-blue-500" }
    if (bmi < 25) return { category: "Normal Weight", color: "text-green-500" }
    if (bmi < 30) return { category: "Overweight", color: "text-yellow-500" }
    return { category: "Obese", color: "text-red-500" }
  }

  const calorieConsumption = useMemo(() => {
    if (!foodData || foodData.length === 0) return 0
    return foodData.reduce((sum, item) => sum + (item.calories || 0), 0)
  }, [foodData])

  if (!bmiData) {
    return (
      <div className="bg-muted rounded-lg p-8 text-center text-muted-foreground">
        <p>Enter your health information to see summary</p>
      </div>
    )
  }

  const bmiInfo = getBMICategory(bmiData.bmi)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
        <div className="text-sm text-muted-foreground mb-2">BMI</div>
        <div className="text-3xl font-bold text-primary">{bmiData.bmi.toFixed(1)}</div>
        <div className={`text-sm font-medium ${bmiInfo.color}`}>{bmiInfo.category}</div>
      </div>

      <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
        <div className="text-sm text-muted-foreground mb-2">TDEE (Kcal/day)</div>
        <div className="text-3xl font-bold text-primary">{Math.round(bmiData.tdee)}</div>
        <div className="text-xs text-muted-foreground mt-1">Daily requirement</div>
      </div>

      <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
        <div className="text-sm text-muted-foreground mb-2">Today's Intake</div>
        <div className="text-3xl font-bold text-blue-500">{calorieConsumption}</div>
        <div className="text-xs text-muted-foreground mt-1">
          {bmiData.tdee ? `${((calorieConsumption / bmiData.tdee) * 100).toFixed(0)}% of TDEE` : "—"}
        </div>
      </div>

      <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
        <div className="text-sm text-muted-foreground mb-2">Remaining</div>
        <div className="text-3xl font-bold text-green-500">
          {Math.max(0, Math.round(bmiData.tdee - calorieConsumption))}
        </div>
        <div className="text-xs text-muted-foreground mt-1">Kcal left today</div>
      </div>
    </div>
  )
}
