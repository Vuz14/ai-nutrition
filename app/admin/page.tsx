"use client"

import { useState, useEffect } from "react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import AdminLayout from "@/components/admin/admin-layout"
import UserManagement from "@/components/admin/user-management"
import NutritionPlans from "@/components/admin/nutrition-plans"
import { getDashboardStats } from "@/lib/services/admin-api"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("home")
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getDashboardStats()
        setStats(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch dashboard statistics")
        console.error("[v0] Error fetching dashboard stats:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-lg font-semibold">Loading dashboard...</div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
        </TabsList>

        <TabsContent value="home" className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {stats && (
            <>
              {/* Key Metrics Cards - Live Data from SQL Server */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Total Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.totalUsers?.toLocaleString() || 0}</div>
                    <p className="text-xs text-green-600 mt-1">From database</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Active This Week</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.activeUsersThisWeek || 0}</div>
                    <p className="text-xs text-green-600 mt-1">Last 7 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">Avg BMI</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.averageBMI || 0}</div>
                    <p className="text-xs text-gray-500 mt-1">Across users</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">New Users Today</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.newUsersToday || 0}</div>
                    <p className="text-xs text-blue-600 mt-1">Today</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">New Nutrition Plans</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.newNutritionPlans || 0}</div>
                    <p className="text-xs text-blue-600 mt-1">This week</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-gray-500">New Workouts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stats.newWorkoutPlans || 0}</div>
                    <p className="text-xs text-blue-600 mt-1">This week</p>
                  </CardContent>
                </Card>
              </div>

              {/* Charts - Live Data Visualization */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* BMI Distribution Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>BMI Distribution</CardTitle>
                    <CardDescription>User distribution across BMI categories (Live Data)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {stats.bmiDistribution && stats.bmiDistribution.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={stats.bmiDistribution}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ value }: any) => {
                              const total = stats.bmiDistribution.reduce(
                                (sum: number, item: any) => sum + item.value,
                                0,
                              )
                              const percentage = ((value / total) * 100).toFixed(1)
                              return `${percentage}%`
                            }}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {stats.bmiDistribution.map((entry: any, index: number) => (
                              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => value} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-300 flex items-center justify-center text-gray-500">No BMI data available</div>
                    )}
                  </CardContent>
                </Card>

                {/* Common Goals Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Most Common Goals</CardTitle>
                    <CardDescription>User fitness goals breakdown (Live Data)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {stats.commonGoals && stats.commonGoals.length > 0 ? (
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={stats.commonGoals}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="value" fill="#3b82f6" />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-300 flex items-center justify-center text-gray-500">
                        No goals data available
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </TabsContent>

        <TabsContent value="users">
          <UserManagement />
        </TabsContent>

        <TabsContent value="nutrition">
          <NutritionPlans />
        </TabsContent>
      </Tabs>
    </AdminLayout>
  )
}
