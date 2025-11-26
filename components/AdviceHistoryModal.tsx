"use client"

import { useState } from "react"
import { AppleCard } from "@/components/ui/AppleCard"
import { updateNutritionAdvice, deleteNutritionAdvice } from "@/lib/services/api"
import { useToast } from "@/hooks/use-toast"

interface Advice {
  id: number
  health_analysis: string
  meal_plan: string
  workout_plan: string
  recommended_calories: number
  created_at: string
  edited_at?: string
  is_edited: boolean
}

interface AdviceHistoryModalProps {
  advice: Advice | null
  onClose: () => void
  onUpdated: (updated: Advice) => void
  onDeleted?: (adviceId: number) => void
}

export default function AdviceHistoryModal({ advice, onClose, onUpdated, onDeleted }: AdviceHistoryModalProps) {
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [editData, setEditData] = useState<Partial<Advice> | null>(null)

  if (!advice) return null

  const handleEditClick = () => {
    setEditData({ ...advice })
    setIsEditing(true)
  }

  const handleSaveEdit = async () => {
    if (!editData) return

    setIsSaving(true)
    try {
      const updated = await updateNutritionAdvice(advice.id, {
        health_analysis: editData.health_analysis,
        meal_plan: editData.meal_plan,
        workout_plan: editData.workout_plan,
        recommended_calories: editData.recommended_calories,
      })
      onUpdated(updated)
      setIsEditing(false)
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
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this advice? This action cannot be undone.")) {
      return
    }

    setIsDeleting(true)
    try {
      await deleteNutritionAdvice(advice.id)
      toast({
        title: "Success",
        description: "Advice deleted successfully!",
      })
      onDeleted?.(advice.id)
      onClose()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete advice",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <AppleCard className="w-full max-h-[90vh] overflow-y-auto max-w-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">Advice Details</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-900 text-2xl font-light">
            ✕
          </button>
        </div>

        {!isEditing ? (
          <>
            {/* View Mode */}
            <div className="space-y-6">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Health Analysis</p>
                <div className="bg-white/40 rounded-2xl p-4 backdrop-blur-sm">
                  <p className="text-gray-900 whitespace-pre-wrap text-sm">{advice.health_analysis}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Recommended Daily Calories</p>
                <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-4">
                  <p className="text-3xl font-bold text-gray-900">{Math.round(advice.recommended_calories)} kcal</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Meal Plan</p>
                <div className="bg-white/40 rounded-2xl p-4 backdrop-blur-sm">
                  <p className="text-gray-900 whitespace-pre-wrap text-sm">{advice.meal_plan}</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Workout Plan</p>
                <div className="bg-white/40 rounded-2xl p-4 backdrop-blur-sm">
                  <p className="text-gray-900 whitespace-pre-wrap text-sm">{advice.workout_plan}</p>
                </div>
              </div>

              <div className="text-xs text-gray-600 pt-4 border-t border-gray-200">
                <p>Created: {new Date(advice.created_at).toLocaleString()}</p>
                {advice.is_edited && advice.edited_at && (
                  <p>Last edited: {new Date(advice.edited_at).toLocaleString()}</p>
                )}
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  onClick={handleEditClick}
                  className="flex-1 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors font-semibold"
                >
                  Edit Advice
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors font-semibold disabled:opacity-50"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-full transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Edit Mode */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Health Analysis</label>
                <textarea
                  value={editData?.health_analysis || ""}
                  onChange={(e) => setEditData({ ...editData, health_analysis: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Daily Calories</label>
                <input
                  type="number"
                  value={editData?.recommended_calories || ""}
                  onChange={(e) =>
                    setEditData({ ...editData, recommended_calories: Number.parseFloat(e.target.value) })
                  }
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Meal Plan</label>
                <textarea
                  value={editData?.meal_plan || ""}
                  onChange={(e) => setEditData({ ...editData, meal_plan: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-32"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Workout Plan</label>
                <textarea
                  value={editData?.workout_plan || ""}
                  onChange={(e) => setEditData({ ...editData, workout_plan: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 min-h-32"
                />
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  onClick={handleSaveEdit}
                  disabled={isSaving}
                  className="flex-1 px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors font-semibold disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setEditData(null)
                  }}
                  className="flex-1 px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-full transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        )}
      </AppleCard>
    </div>
  )
}
