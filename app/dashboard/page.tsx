"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { useAuth } from "@/lib/hooks/useAuth"
import { useToast } from "@/hooks/use-toast"
import { getLatestBMI, getUserProfile, getDailyMeals } from "@/lib/services/api"
import TodaysMealPlan from "@/components/TodaysMealPlan"
import CalorieProgressBar from "@/components/CalorieProgressBar"
import MacroComparison from "@/components/MacroComparison"
import WeeklyProgressChart from "@/components/WeeklyProgressChart"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function DashboardPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user: authUser, loading: authLoading } = useAuth()
  const [latestBMI, setLatestBMI] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [dailyMeals, setDailyMeals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authLoading) return

    if (!authUser) {
      router.push("/login")
      return
    }

    const fetchData = async () => {
      try {
        const [bmiData, profileData, mealsData] = await Promise.all([
          getLatestBMI().catch(() => null),
          getUserProfile(),
          getDailyMeals().catch(() => []),
        ])
        setLatestBMI(bmiData)
        setProfile(profileData)
        setDailyMeals(Array.isArray(mealsData) ? mealsData : [])
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [authUser, authLoading, router, toast])

  // Sample data for charts - in a real app, this would come from the API
  const bmiData = useMemo(
    () => [
      { day: "Mon", bmi: 24.5, tdee: 2200 },
      { day: "Tue", bmi: 24.3, tdee: 2180 },
      { day: "Wed", bmi: 24.2, tdee: 2190 },
      { day: "Thu", bmi: 24.1, tdee: 2170 },
      { day: "Fri", bmi: 24.0, tdee: 2160 },
      { day: "Sat", bmi: 23.9, tdee: 2150 },
      { day: "Sun", bmi: latestBMI?.bmi || 23.8, tdee: latestBMI?.tdee || 2140 },
    ],
    [latestBMI],
  )

  const totalCaloriesConsumed = useMemo(() => {
    return dailyMeals.reduce((sum: number, meal: any) => sum + (meal.calories || 0), 0)
  }, [dailyMeals])

  const weeklyProgressData = useMemo(
    () => [
      { day: "Mon", calories: 1950, goal: 2140 },
      { day: "Tue", calories: 2100, goal: 2140 },
      { day: "Wed", calories: 2050, goal: 2140 },
      { day: "Thu", calories: 2180, goal: 2140 },
      { day: "Fri", calories: 2120, goal: 2140 },
      { day: "Sat", calories: 2200, goal: 2140 },
      { day: "Sun", calories: totalCaloriesConsumed, goal: latestBMI?.tdee || 2140 },
    ],
    [totalCaloriesConsumed, latestBMI],
  )

  const calorieData = useMemo(
    () => [
      { time: "7 AM", calories: 350 },
      { time: "10 AM", calories: 150 },
      { time: "1 PM", calories: 550 },
      { time: "4 PM", calories: 200 },
      { time: "7 PM", calories: 600 },
    ],
    [],
  )

  const macroData = useMemo(() => {
    const totalProtein = dailyMeals.reduce((sum: number, meal: any) => sum + (meal.protein || 0), 0)
    const totalCarbs = dailyMeals.reduce((sum: number, meal: any) => sum + (meal.carbs || 0), 0)
    const totalFat = dailyMeals.reduce((sum: number, meal: any) => sum + (meal.fat || 0), 0)

    return [
      { name: "Protein", value: totalProtein, color: "#FF7EB3" },
      { name: "Carbs", value: totalCarbs, color: "#7BDFF2" },
      { name: "Fat", value: totalFat, color: "#C3AED6" },
    ]
  }, [dailyMeals])

  const stats = useMemo(
    () => [
      { label: "Current BMI", value: latestBMI?.bmi?.toFixed(1) || "N/A", color: "from-pink-200 to-pink-100" },
      {
        label: "Daily Calories",
        value: latestBMI?.tdee ? Math.round(latestBMI.tdee).toLocaleString() : "N/A",
        color: "from-cyan-200 to-teal-200",
      },
      { label: "Category", value: latestBMI?.category || "N/A", color: "from-purple-200 to-slate-200" },
      {
        label: "Goal",
        value: profile?.goal ? profile.goal.charAt(0).toUpperCase() + profile.goal.slice(1) : "N/A",
        color: "from-green-200 to-emerald-200",
      },
    ],
    [latestBMI, profile],
  )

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
        <SectionTitle
          title={`Welcome, ${profile?.full_name || "User"}!`}
          subtitle="Track your health metrics and nutrition data over time"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, idx) => (
            <AppleCard key={idx} className={`p-6 bg-gradient-to-br ${stat.color}`}>
              <p className="text-sm text-gray-600 font-medium mb-2">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </AppleCard>
          ))}
        </div>

        {/* Today's Meals and Calorie Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <TodaysMealPlan />
          <AppleCard className="p-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Calorie Tracker</h3>
            <CalorieProgressBar consumed={totalCaloriesConsumed} recommended={latestBMI?.tdee || 2000} />
          </AppleCard>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* BMI Progress */}
          <AppleCard className="p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">BMI Progress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={bmiData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="day" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#fff", borderRadius: "12px", border: "1px solid #e5e5e5" }}
                  cursor={{ strokeDasharray: "3 3" }}
                />
                <Line type="monotone" dataKey="bmi" stroke="#FF7EB3" strokeWidth={3} dot={{ fill: "#FF7EB3", r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </AppleCard>

          <AppleCard className="p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Weekly Calorie Trend</h3>
            <WeeklyProgressChart data={weeklyProgressData} />
          </AppleCard>
        </div>

        {/* Macronutrients */}
        <AppleCard className="p-8 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Today's Macronutrients</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}g`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            <div className="flex flex-col justify-center space-y-4">
              {macroData.map((macro, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-white/60 rounded-2xl backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-lg" style={{ backgroundColor: macro.color }}></div>
                    <span className="font-medium text-gray-900">{macro.name}</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{macro.value}g</span>
                </div>
              ))}
            </div>
          </div>
        </AppleCard>

        <AppleCard className="p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Macronutrient Comparison</h3>
          <MacroComparison
            consumed={{
              protein: macroData[0]?.value || 0,
              carbs: macroData[1]?.value || 0,
              fat: macroData[2]?.value || 0,
            }}
          />
          <p className="text-xs text-gray-600 mt-4 text-center">
            Cyan bars show today's consumed macros • Pink bars show recommended targets
          </p>
        </AppleCard>
      </main>
    </div>
  )
}
