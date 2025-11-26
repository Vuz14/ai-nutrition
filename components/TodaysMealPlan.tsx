"use client"

import { useState, useEffect } from "react"
import { AppleCard } from "@/components/ui/AppleCard"
import { getDailyMeals, deleteDailyMeal, updateDailyMeal } from "@/lib/services/api"
import { useToast } from "@/hooks/use-toast"
import { Shimmer } from "@/components/ui/Shimmer"

interface Meal {
  id: number
  food_name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  quantity?: number
  unit?: string
}

export default function TodaysMealPlan() {
  const { toast } = useToast()
  const [meals, setMeals] = useState<Meal[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editData, setEditData] = useState<Partial<Meal> | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadMeals()
  }, [])

  const loadMeals = async () => {
    try {
      setLoading(true)
      const data = await getDailyMeals()
      setMeals(Array.isArray(data) ? data : [])
    } catch (error) {
      console.log("[v0] Could not load daily meals")
      setMeals([])
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteMeal = async (mealId: number) => {
    setDeleting(mealId)
    try {
      await deleteDailyMeal(mealId)
      setMeals(meals.filter((m) => m.id !== mealId))
      toast({
        title: "Success",
        description: "Meal removed from today's plan",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete meal",
        variant: "destructive",
      })
    } finally {
      setDeleting(null)
    }
  }

  const handleEditClick = (meal: Meal) => {
    setEditingId(meal.id)
    setEditData({ ...meal })
  }

  const handleSaveEdit = async (mealId: number) => {
    if (!editData) return
    setSaving(true)

    try {
      await updateDailyMeal(mealId, {
        quantity: editData.quantity,
        calories: editData.calories,
        protein: editData.protein,
        carbs: editData.carbs,
        fat: editData.fat,
      })

      setMeals(meals.map((m) => (m.id === mealId ? { ...m, ...editData } : m)))

      setEditingId(null)
      setEditData(null)
      toast({
        title: "Success",
        description: "Meal updated successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update meal",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories || 0), 0)
  const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein || 0), 0)
  const totalCarbs = meals.reduce((sum, meal) => sum + (meal.carbs || 0), 0)
  const totalFat = meals.reduce((sum, meal) => sum + (meal.fat || 0), 0)

  if (loading) {
    return (
      <AppleCard className="p-8">
        <h3 className="text-2xl font-semibold text-gray-900 mb-6">Today's Meal Plan</h3>
        <Shimmer className="h-32 rounded-2xl" />
      </AppleCard>
    )
  }

  return (
    <AppleCard className="p-8">
      <h3 className="text-2xl font-semibold text-gray-900 mb-6">Today's Meal Plan</h3>

      {meals.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-2">No meals added yet</p>
          <p className="text-sm text-gray-500">Analyze food images and add them to your daily meal plan</p>
        </div>
      ) : (
        <>
          {/* Meals List */}
          <div className="space-y-4 mb-8">
            {meals.map((meal) => (
              <div key={meal.id}>
                {editingId === meal.id ? (
                  <div className="p-4 bg-blue-50 rounded-2xl space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Food Name</label>
                      <input
                        type="text"
                        value={editData?.food_name || ""}
                        onChange={(e) => setEditData({ ...editData, food_name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Calories</label>
                        <input
                          type="number"
                          value={editData?.calories || ""}
                          onChange={(e) => setEditData({ ...editData, calories: Number.parseFloat(e.target.value) })}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Quantity</label>
                        <input
                          type="number"
                          value={editData?.quantity || ""}
                          onChange={(e) => setEditData({ ...editData, quantity: Number.parseFloat(e.target.value) })}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Protein (g)</label>
                        <input
                          type="number"
                          value={editData?.protein || ""}
                          onChange={(e) => setEditData({ ...editData, protein: Number.parseFloat(e.target.value) })}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Carbs (g)</label>
                        <input
                          type="number"
                          value={editData?.carbs || ""}
                          onChange={(e) => setEditData({ ...editData, carbs: Number.parseFloat(e.target.value) })}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Fat (g)</label>
                        <input
                          type="number"
                          value={editData?.fat || ""}
                          onChange={(e) => setEditData({ ...editData, fat: Number.parseFloat(e.target.value) })}
                          className="w-full px-3 py-2 rounded-lg bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSaveEdit(meal.id)}
                        disabled={saving}
                        className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg transition-colors disabled:opacity-50 font-medium"
                      >
                        {saving ? "Saving..." : "Save"}
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null)
                          setEditData(null)
                        }}
                        className="flex-1 px-3 py-2 bg-gray-300 hover:bg-gray-400 text-gray-900 text-sm rounded-lg transition-colors font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // View mode
                  <div className="flex items-center justify-between p-4 bg-white/50 rounded-2xl">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{meal.food_name}</p>
                      <p className="text-sm text-gray-600">
                        {meal.calories} kcal • P: {meal.protein}g C: {meal.carbs}g F: {meal.fat}g
                      </p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleEditClick(meal)}
                        className="px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit meal"
                      >
                        ✎
                      </button>
                      <button
                        onClick={() => handleDeleteMeal(meal.id)}
                        disabled={deleting === meal.id}
                        className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete meal"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Nutrition Summary Totals */}
          <div className="grid grid-cols-4 gap-3 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{totalCalories}</p>
              <p className="text-xs text-gray-600">Calories</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{totalProtein}g</p>
              <p className="text-xs text-gray-600">Protein</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{totalCarbs}g</p>
              <p className="text-xs text-gray-600">Carbs</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{totalFat}g</p>
              <p className="text-xs text-gray-600">Fat</p>
            </div>
          </div>
        </>
      )}
    </AppleCard>
  )
}
