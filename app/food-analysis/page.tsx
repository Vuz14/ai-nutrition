"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { Shimmer } from "@/components/ui/Shimmer"
import { useAuth } from "@/lib/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"
import { analyzeFoodImage, getFoodHistory, saveMealToDailyPlan } from "@/lib/services/api"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

export default function FoodAnalysisPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user: authUser, loading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [savingMeal, setSavingMeal] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<any>(null)
  const [history, setHistory] = useState<any[]>([])
  const [mealSaved, setMealSaved] = useState(false)

  useEffect(() => {
    if (authLoading) return

    if (!authUser) {
      router.push("/login")
      return
    }

    const loadHistory = async () => {
      try {
        const historyData = await getFoodHistory()
        setHistory(historyData)
      } catch (error) {
        console.log("[v0] Could not load food history")
      }
    }

    loadHistory()
  }, [authUser, authLoading, router])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Error",
        description: "Please upload a valid image file",
        variant: "destructive",
      })
      return
    }

    const reader = new FileReader()
    reader.onload = async (event) => {
      const result = event.target?.result as string
      setPreview(result)

      setLoading(true)
      try {
        const response = await analyzeFoodImage(file)

        setAnalysis({
          name: response.food_name,
          calories: Math.round(response.calories),
          description: `Estimated calories: ${Math.round(response.calories)} kcal`,
          confidence: 0.85,
          protein: Math.round((response.calories * 0.25) / 4), // Assume 25% protein
          carbs: Math.round((response.calories * 0.5) / 4), // Assume 50% carbs
          fat: Math.round((response.calories * 0.25) / 9), // Assume 25% fat
        })

        setMealSaved(false)

        toast({
          title: "Success",
          description: "Food analysis complete!",
        })

        // Refresh history
        const updatedHistory = await getFoodHistory()
        setHistory(updatedHistory)
      } catch (error) {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Failed to analyze image",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleAddToMealPlan = async () => {
    if (!analysis) return

    setSavingMeal(true)
    try {
      await saveMealToDailyPlan({
        food_name: analysis.name,
        calories: analysis.calories,
        protein: analysis.protein,
        carbs: analysis.carbs,
        fat: analysis.fat,
        quantity: 1,
        unit: "serving",
      })

      setMealSaved(true)
      toast({
        title: "Success",
        description: "Meal added to today's meal plan!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to add meal to plan",
        variant: "destructive",
      })
    } finally {
      setSavingMeal(false)
    }
  }

  const macroColors = ["#FF7EB3", "#7BDFF2", "#C3AED6"]
  const macroData = analysis
    ? [
        { name: "Protein", value: analysis.protein },
        { name: "Carbs", value: analysis.carbs },
        { name: "Fat", value: analysis.fat },
      ]
    : []

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-white animate-fade-in">
        <Navigation />
        <main className="container mx-auto px-4 py-12">
          <p className="text-center text-gray-600">Loading...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-white animate-fade-in">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <SectionTitle
          title="Food Analysis"
          subtitle="Upload a food image to get instant calorie and nutritional analysis"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Card */}
          <AppleCard className="p-8 h-fit">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Upload Food Image</h3>

            <label className="block">
              <div className="border-2 border-dashed border-blue-200 rounded-3xl p-12 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/30 transition-all duration-300">
                <svg
                  className="w-12 h-12 mx-auto mb-4 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-gray-900 font-semibold">Click to upload food image</p>
                <p className="text-gray-600 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
              </div>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" disabled={loading} />
            </label>

            {preview && !loading && (
              <div className="mt-6">
                <img
                  src={preview || "/placeholder.svg"}
                  alt="Food preview"
                  className="rounded-2xl w-full h-64 object-cover"
                />
              </div>
            )}

            {loading && (
              <div className="mt-6 space-y-3">
                <Shimmer className="h-64 rounded-2xl" />
                <p className="text-center text-gray-600 text-sm">Analyzing image...</p>
              </div>
            )}
          </AppleCard>

          {/* Results Card */}
          {analysis && !loading && (
            <div className="space-y-6">
              <AppleCard gradient className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{analysis.name}</h3>

                <div className="mb-6 bg-white/40 rounded-2xl p-4 backdrop-blur-sm">
                  <p className="text-3xl font-bold text-gray-900 mb-1">{analysis.calories}</p>
                  <p className="text-sm text-gray-600">Total Calories</p>
                </div>

                <p className="text-gray-700 text-sm mb-4">{analysis.description}</p>

                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Confidence: {(analysis.confidence * 100).toFixed(0)}%</span>
                </div>

                <button
                  onClick={handleAddToMealPlan}
                  disabled={savingMeal || mealSaved}
                  className={`w-full px-6 py-3 rounded-full font-semibold transition-all ${
                    mealSaved
                      ? "bg-green-500 text-white"
                      : "bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white disabled:opacity-50"
                  }`}
                >
                  {mealSaved ? "Added to meal plan ✓" : savingMeal ? "Adding..." : "Add to Today's Meal Plan"}
                </button>
              </AppleCard>

              {/* Macro Breakdown */}
              <AppleCard className="p-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-6 text-center">Macronutrients</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={macroData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}g`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {macroData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={macroColors[index % macroColors.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{analysis.protein}g</div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{analysis.carbs}g</div>
                    <div className="text-sm text-gray-600">Carbs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{analysis.fat}g</div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                </div>
              </AppleCard>
            </div>
          )}
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Recent Analyses</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {history.slice(0, 6).map((item) => (
                <AppleCard key={item.id} className="p-4">
                  <p className="font-semibold text-gray-900">{item.food_name}</p>
                  <p className="text-sm text-gray-600 mb-2">{Math.round(item.calories)} kcal</p>
                  <p className="text-xs text-gray-500">{new Date(item.created_at).toLocaleDateString()}</p>
                </AppleCard>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
