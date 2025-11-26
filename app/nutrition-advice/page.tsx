"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { GradientButton } from "@/components/ui/GradientButton"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { useAuth } from "@/lib/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"
import { getNutritionAdvice, getAdviceHistory, updateNutritionAdvice, getUserProfile } from "@/lib/services/api"
import AdviceHistoryModal from "@/components/AdviceHistoryModal"

export default function NutritionAdvicePage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user: authUser, loading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [userProfile, setUserProfile] = useState<any>(null)
  const [advice, setAdvice] = useState<any>(null)
  const [editingAdvice, setEditingAdvice] = useState<any>(null)
  const [adviceHistory, setAdviceHistory] = useState<any[]>([])
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<any>(null)
  const [adviceInputs, setAdviceInputs] = useState({
    age: "",
    gender: "male",
    height: "",
    weight: "",
    activity_level: "moderate",
    goal: "maintain",
  })

  useEffect(() => {
    if (authLoading) return

    if (!authUser) {
      router.push("/login")
      return
    }

    const loadData = async () => {
      try {
        const [profile, history] = await Promise.all([getUserProfile(), getAdviceHistory()])
        setUserProfile(profile)
        setAdviceHistory(history)
        if (profile) {
          setAdviceInputs({
            age: profile.age?.toString() || "",
            gender: profile.gender || "male",
            height: profile.height?.toString() || "",
            weight: profile.weight?.toString() || "",
            activity_level: profile.activity_level || "moderate",
            goal: profile.goal || "maintain",
          })
        }
      } catch (error) {
        console.log("[v0] Could not load profile data")
      }
    }

    loadData()
  }, [authUser, authLoading, router])

  const handleGenerateAdvice = async () => {
    if (!adviceInputs.height || !adviceInputs.weight) {
      toast({
        title: "Error",
        description: "Please fill in height and weight",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const response = await getNutritionAdvice(
        adviceInputs.age ? Number.parseInt(adviceInputs.age) : 30,
        adviceInputs.gender,
        Number.parseFloat(adviceInputs.height),
        Number.parseFloat(adviceInputs.weight),
        adviceInputs.activity_level,
        adviceInputs.goal,
        0,
      )
      setAdvice(response)
      setEditingAdvice(null)
      toast({
        title: "Success",
        description: "Nutrition advice generated!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate advice",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSaveEdits = async () => {
    if (!advice?.id || !editingAdvice) return

    try {
      const updated = await updateNutritionAdvice(advice.id, editingAdvice)
      setAdvice(updated)
      setEditingAdvice(null)
      toast({
        title: "Success",
        description: "Advice updated successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update advice",
        variant: "destructive",
      })
    }
  }

  const handleViewHistoryItem = (item: any) => {
    setSelectedHistoryItem(item)
  }

  const handleAdviceUpdated = (updated: any) => {
    setAdviceHistory(adviceHistory.map((item) => (item.id === updated.id ? updated : item)))
  }

  const handleAdviceDeleted = (deletedId: number) => {
    setAdviceHistory(adviceHistory.filter((item) => item.id !== deletedId))
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-white">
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
          title="Nutrition & Health Advice"
          subtitle="Get personalized nutrition tips based on your health profile"
        />

        <AppleCard className="p-8 mb-12 max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Your Health Information</h3>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  value={adviceInputs.age}
                  onChange={(e) => setAdviceInputs({ ...adviceInputs, age: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <select
                  value={adviceInputs.gender}
                  onChange={(e) => setAdviceInputs({ ...adviceInputs, gender: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={adviceInputs.height}
                  onChange={(e) => setAdviceInputs({ ...adviceInputs, height: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="175"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={adviceInputs.weight}
                  onChange={(e) => setAdviceInputs({ ...adviceInputs, weight: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="70"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                <select
                  value={adviceInputs.activity_level}
                  onChange={(e) => setAdviceInputs({ ...adviceInputs, activity_level: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="active">Active</option>
                  <option value="veryActive">Very Active</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
                <select
                  value={adviceInputs.goal}
                  onChange={(e) => setAdviceInputs({ ...adviceInputs, goal: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain</option>
                  <option value="gain">Gain Weight</option>
                </select>
              </div>
            </div>
          </div>

          <GradientButton variant="cyan" onClick={handleGenerateAdvice} disabled={loading} className="w-full mt-8">
            {loading ? "Generating..." : "Generate Personalized Advice"}
          </GradientButton>
        </AppleCard>

        {/* Generated Advice */}
        {advice && !editingAdvice && (
          <AppleCard className="p-8 mb-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Your Personalized Advice</h3>

            <div className="mb-8">
              <h4 className="font-semibold text-gray-900 mb-3">Health Analysis</h4>
              <div className="bg-white/40 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-gray-900 whitespace-pre-wrap">{advice.health_analysis}</p>
              </div>
            </div>

            {advice.recommended_calories && (
              <div className="mb-8 p-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl">
                <p className="text-sm text-gray-600 font-medium">Daily Calorie Target</p>
                <p className="text-3xl font-bold text-gray-900">{Math.round(advice.recommended_calories)} kcal</p>
              </div>
            )}

            {advice.meal_plan && (
              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-3">Recommended Meal Plan</h4>
                <div className="bg-white/40 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-gray-900 whitespace-pre-wrap">{advice.meal_plan}</p>
                </div>
              </div>
            )}

            {advice.workout_plan && (
              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-3">Workout Plan</h4>
                <div className="bg-white/40 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-gray-900 whitespace-pre-wrap">{advice.workout_plan}</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setEditingAdvice({ ...advice })}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors"
            >
              Edit Advice
            </button>

            <p className="text-sm text-gray-600 mt-6">
              Generated on {new Date(advice.created_at).toLocaleString()}
              {advice.is_edited && ` • Last edited ${new Date(advice.edited_at).toLocaleString()}`}
            </p>
          </AppleCard>
        )}

        {editingAdvice && (
          <AppleCard className="p-8 mb-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Edit Advice</h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Health Analysis</label>
                <textarea
                  value={editingAdvice.health_analysis || ""}
                  onChange={(e) => setEditingAdvice({ ...editingAdvice, health_analysis: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Daily Calories</label>
                <input
                  type="number"
                  value={editingAdvice.recommended_calories || ""}
                  onChange={(e) =>
                    setEditingAdvice({ ...editingAdvice, recommended_calories: Number.parseFloat(e.target.value) })
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Meal Plan</label>
                <textarea
                  value={editingAdvice.meal_plan || ""}
                  onChange={(e) => setEditingAdvice({ ...editingAdvice, meal_plan: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Workout Plan</label>
                <textarea
                  value={editingAdvice.workout_plan || ""}
                  onChange={(e) => setEditingAdvice({ ...editingAdvice, workout_plan: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-32"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <GradientButton variant="cyan" onClick={handleSaveEdits} className="flex-1">
                Save Changes
              </GradientButton>
              <button
                onClick={() => setEditingAdvice(null)}
                className="flex-1 px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-900 rounded-full transition-colors"
              >
                Cancel
              </button>
            </div>
          </AppleCard>
        )}

        {adviceHistory.length > 0 && !editingAdvice && (
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Previous Advice</h3>
            <div className="space-y-4">
              {adviceHistory.slice(0, 5).map((item) => (
                <AppleCard
                  key={item.id}
                  className="p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => handleViewHistoryItem(item)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-2">
                        {new Date(item.created_at).toLocaleDateString()} • Goal: {item.goal}
                        {item.is_edited && " • Edited"}
                      </p>
                      <p className="text-gray-900 line-clamp-3">{item.health_analysis}</p>
                    </div>
                    <div className="ml-4 text-gray-400">→</div>
                  </div>
                </AppleCard>
              ))}
            </div>
          </div>
        )}
      </main>

      <AdviceHistoryModal
        advice={selectedHistoryItem}
        onClose={() => setSelectedHistoryItem(null)}
        onUpdated={handleAdviceUpdated}
        onDeleted={handleAdviceDeleted}
      />
    </div>
  )
}
