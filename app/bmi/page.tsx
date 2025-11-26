"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { GradientButton } from "@/components/ui/GradientButton"
import { InputField } from "@/components/ui/InputField"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { useAuth } from "@/lib/hooks/useAuth"
import { getBMICategory, getHealthRecommendation } from "@/lib/services/bmiService"
import { useToast } from "@/hooks/use-toast"
import { calculateBMI as callBMIAPI, getUserProfile } from "@/lib/services/api"

export default function BMIPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user: authUser, loading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [metrics, setMetrics] = useState({
    age: "",
    gender: "male" as "male" | "female",
    height: "",
    weight: "",
    activityLevel: "moderate",
  })
  const [result, setResult] = useState<any>(null)

  useEffect(() => {
    if (authLoading) return
    if (!authUser) {
      router.push("/login")
      return
    }

    const loadUserProfile = async () => {
      try {
        const profile = await getUserProfile()
        setMetrics({
          age: profile.age?.toString() || "",
          gender: (profile.gender as "male" | "female") || "male",
          height: profile.height?.toString() || "",
          weight: profile.weight?.toString() || "",
          activityLevel: profile.activity_level || "moderate",
        })
      } catch (error) {
        console.log("[v0] Could not load user profile")
      }
    }

    loadUserProfile()
  }, [authUser, authLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!metrics.age || !metrics.height || !metrics.weight) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    try {
      const response = await callBMIAPI(
        Number.parseInt(metrics.age),
        metrics.gender,
        Number.parseFloat(metrics.height),
        Number.parseFloat(metrics.weight),
        metrics.activityLevel,
      )

      setResult(response)
      setShowResults(true)
      toast({
        title: "Success",
        description: "BMI calculated successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to calculate BMI",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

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
          title="Health Metrics Calculator"
          subtitle="Enter your information to calculate BMI, TDEE, and get health recommendations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Card */}
          <AppleCard className="p-8 h-fit">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Your Information</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Age"
                  type="number"
                  value={metrics.age}
                  onChange={(e) => setMetrics({ ...metrics, age: e.target.value })}
                  placeholder="25"
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select
                    value={metrics.gender}
                    onChange={(e) => setMetrics({ ...metrics, gender: e.target.value as "male" | "female" })}
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Height (cm)"
                  type="number"
                  value={metrics.height}
                  onChange={(e) => setMetrics({ ...metrics, height: e.target.value })}
                  placeholder="175"
                />
                <InputField
                  label="Weight (kg)"
                  type="number"
                  value={metrics.weight}
                  onChange={(e) => setMetrics({ ...metrics, weight: e.target.value })}
                  placeholder="70"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                <select
                  value={metrics.activityLevel}
                  onChange={(e) => setMetrics({ ...metrics, activityLevel: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                >
                  <option value="sedentary">Sedentary (little exercise)</option>
                  <option value="light">Lightly active (1-3 days/week)</option>
                  <option value="moderate">Moderately active (3-5 days/week)</option>
                  <option value="active">Very active (6-7 days/week)</option>
                  <option value="veryActive">Extremely active (physical job)</option>
                </select>
              </div>

              <GradientButton type="submit" variant="pink" className="w-full mt-6" disabled={loading}>
                {loading ? "Calculating..." : "Calculate Metrics"}
              </GradientButton>
            </form>
          </AppleCard>

          {/* Results Card */}
          {showResults && result && (
            <div className="space-y-6">
              <AppleCard gradient className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Your Results</h3>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-gray-900 mb-2">{result.bmi}</p>
                    <p className={`font-semibold ${getBMICategory(result.bmi).color}`}>{result.category}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-5xl font-bold text-gray-900 mb-2">{Math.round(result.tdee)}</p>
                    <p className="text-sm text-gray-600">Daily Calories</p>
                  </div>
                </div>

                <div className="bg-white/40 rounded-2xl p-4 backdrop-blur-sm">
                  <p className="text-sm font-medium text-gray-700 mb-2">Recommendation</p>
                  <p className="text-gray-900">{getHealthRecommendation(result.bmi)}</p>
                </div>
              </AppleCard>

              <div className="grid grid-cols-1 gap-4">
                <AppleCard className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Health Metrics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">BMR (Basal Metabolic Rate)</span>
                      <span className="font-semibold text-gray-900">{Math.round(result.bmr)} kcal</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Maintenance Calories</span>
                      <span className="font-semibold text-gray-900">{Math.round(result.tdee)} kcal</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Weight Loss (-500)</span>
                      <span className="font-semibold text-gray-900">{Math.round(result.tdee - 500)} kcal</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Weight Gain (+500)</span>
                      <span className="font-semibold text-gray-900">{Math.round(result.tdee + 500)} kcal</span>
                    </div>
                  </div>
                </AppleCard>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
