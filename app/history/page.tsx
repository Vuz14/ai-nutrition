"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { useAuth } from "@/lib/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"
import { getBMIHistory, getFoodHistory } from "@/lib/services/api"

export default function HistoryPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user: authUser, loading: authLoading } = useAuth()
  const [bmiHistory, setBmiHistory] = useState<any[]>([])
  const [foodHistory, setFoodHistory] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authLoading) return

    if (!authUser) {
      router.push("/login")
      return
    }

    const fetchData = async () => {
      try {
        const [bmiData, foodData] = await Promise.all([getBMIHistory(), getFoodHistory()])
        setBmiHistory(bmiData)
        setFoodHistory(foodData)
      } catch (error) {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Failed to load history",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [authUser, authLoading, router, toast])

  if (authLoading || loading) {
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
        <SectionTitle title="History" subtitle="View your past BMI calculations and food analysis" />

        {/* BMI History */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">BMI History</h3>
          {bmiHistory.length === 0 ? (
            <AppleCard className="p-8 text-center">
              <p className="text-gray-600">No BMI history yet. Start by calculating your BMI!</p>
            </AppleCard>
          ) : (
            <div className="space-y-3">
              {bmiHistory.map((entry) => (
                <AppleCard key={entry.id} className="p-6">
                  <div className="grid grid-cols-4 gap-4 items-center">
                    <div>
                      <p className="text-sm text-gray-600">{new Date(entry.created_at).toLocaleDateString()}</p>
                      <p className="font-semibold text-gray-900">{entry.category}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{entry.bmi}</p>
                      <p className="text-xs text-gray-600">BMI</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{Math.round(entry.bmr)}</p>
                      <p className="text-xs text-gray-600">BMR</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{Math.round(entry.tdee)}</p>
                      <p className="text-xs text-gray-600">TDEE</p>
                    </div>
                  </div>
                </AppleCard>
              ))}
            </div>
          )}
        </div>

        {/* Food History */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Food Analysis History</h3>
          {foodHistory.length === 0 ? (
            <AppleCard className="p-8 text-center">
              <p className="text-gray-600">No food analysis history yet. Start by analyzing food!</p>
            </AppleCard>
          ) : (
            <div className="space-y-3">
              {foodHistory.map((food) => (
                <AppleCard key={food.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{food.food_name}</p>
                      <p className="text-sm text-gray-600">{new Date(food.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">{food.calories}</p>
                      <p className="text-xs text-gray-600">kcal</p>
                    </div>
                  </div>
                </AppleCard>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
