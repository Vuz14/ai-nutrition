"use client"

import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, Search, Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  getAllNutritionPlans,
  deleteNutritionPlan,
  updateNutritionPlan,
  getAllUsers,
  createNutritionPlan,
} from "@/lib/services/admin-api"

interface NutritionPlan {
  id: number
  user_name: string
  user_email: string
  user_id: number
  bmi?: number
  category?: string
  activity_level?: string
  goal?: string
  recommended_calories?: number
  meal_plan?: string
  health_analysis?: string
  created_at?: string
  edited_at?: string
}

interface User {
  id: number
  email: string
  full_name: string
}

export default function NutritionPlans() {
  const [plans, setPlans] = useState<NutritionPlan[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState("")
  const [selectedPlan, setSelectedPlan] = useState<NutritionPlan | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [creating, setCreating] = useState(false)
  const [editData, setEditData] = useState({
    meal_plan: "",
    health_analysis: "",
    recommended_calories: "",
  })
  const [createData, setCreateData] = useState({
    user_id: "",
    bmi: "",
    category: "",
    activity_level: "",
    goal: "",
    recommended_calories: "",
    meal_plan: "",
    health_analysis: "",
  })

  useEffect(() => {
    fetchPlans()
    fetchUsers()
  }, [])

  const fetchPlans = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getAllNutritionPlans(undefined, 0, 100)
      setPlans(data.data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch nutrition plans")
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers(undefined, 0, 1000)
      setUsers(data.data || [])
    } catch (err) {
      console.error("Failed to fetch users:", err)
    }
  }

  const filteredPlans = plans.filter(
    (plan) =>
      plan.user_name.toLowerCase().includes(search.toLowerCase()) ||
      plan.user_email.toLowerCase().includes(search.toLowerCase()),
  )

  const handleEditOpen = (plan: NutritionPlan) => {
    setSelectedPlan(plan)
    setEditData({
      meal_plan: plan.meal_plan || "",
      health_analysis: plan.health_analysis || "",
      recommended_calories: plan.recommended_calories?.toString() || "",
    })
    setIsEditDialogOpen(true)
  }

  const handleSaveChanges = async () => {
  if (!selectedPlan) return
  try {
    const fixedData: Partial<NutritionPlan> = {
      meal_plan: editData.meal_plan,
      health_analysis: editData.health_analysis,
      recommended_calories: editData.recommended_calories
        ? Number(editData.recommended_calories)
        : undefined,
    }

    await updateNutritionPlan(selectedPlan.id, fixedData)

    setPlans(
      plans.map((p) =>
        p.id === selectedPlan.id
          ? { ...p, ...fixedData }
          : p
      )
    )

    setIsEditDialogOpen(false)
  } catch (err) {
    setError(err instanceof Error ? err.message : "Failed to update plan")
  }
}	

  const handleCreatePlan = async () => {
    try {
      setCreating(true)
      if (!createData.user_id) throw new Error("Please select a user")

      const requestData: any = {
        user_id: Number.parseInt(createData.user_id),
        meal_plan: createData.meal_plan || null,
        health_analysis: createData.health_analysis || null,
      }

      if (createData.bmi) requestData.bmi = Number.parseFloat(createData.bmi)
      if (createData.category) requestData.category = createData.category
      if (createData.activity_level) requestData.activity_level = createData.activity_level
      if (createData.goal) requestData.goal = createData.goal
      if (createData.recommended_calories)
        requestData.recommended_calories = Number.parseFloat(createData.recommended_calories)

      await createNutritionPlan(requestData)
      setIsCreateDialogOpen(false)
      setCreateData({
        user_id: "",
        bmi: "",
        category: "",
        activity_level: "",
        goal: "",
        recommended_calories: "",
        meal_plan: "",
        health_analysis: "",
      })
      fetchPlans()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create plan")
    } finally {
      setCreating(false)
    }
  }

  const handleDeletePlan = async (planId: number) => {
    if (!confirm("Are you sure you want to delete this nutrition plan?")) return
    try {
      setDeleting(planId)
      await deleteNutritionPlan(planId)
      setPlans(plans.filter((p) => p.id !== planId))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete plan")
    } finally {
      setDeleting(null)
    }
  }

  return (
    <Card className="bg-white border-slate-200">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-cyan-50 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-slate-900">Nutrition Plans</CardTitle>
            <CardDescription>Manage all nutrition and meal plans - Real-time SQL Server data</CardDescription>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-cyan-600 hover:bg-cyan-700">
                <Plus size={18} /> Create Plan
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-lg font-semibold text-slate-900">Create New Nutrition Plan</DialogTitle>
              </DialogHeader>
              <div className="space-y-5 py-6">
                <div className="space-y-2.5">
                  <Label className="text-slate-700 font-medium text-sm">Select User *</Label>
                  <select
                    className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-slate-900 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition"
                    value={createData.user_id}
                    onChange={(e) => setCreateData({ ...createData, user_id: e.target.value })}
                    required
                  >
                    <option value="">Choose a user...</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.full_name} ({user.email})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2.5">
                    <Label className="text-slate-700 font-medium text-sm">BMI</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={createData.bmi}
                      onChange={(e) => setCreateData({ ...createData, bmi: e.target.value })}
                      className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
                      placeholder="22.5"
                    />
                  </div>
                  <div className="space-y-2.5">
                    <Label className="text-slate-700 font-medium text-sm">Category</Label>
                    <select
                      className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-slate-900 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition"
                      value={createData.category}
                      onChange={(e) => setCreateData({ ...createData, category: e.target.value })}
                    >
                      <option value="">Select...</option>
                      <option value="Underweight">Underweight</option>
                      <option value="Normal">Normal</option>
                      <option value="Overweight">Overweight</option>
                      <option value="Obese">Obese</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2.5">
                    <Label className="text-slate-700 font-medium text-sm">Activity Level</Label>
                    <select
                      className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-slate-900 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition"
                      value={createData.activity_level}
                      onChange={(e) => setCreateData({ ...createData, activity_level: e.target.value })}
                    >
                      <option value="">Select...</option>
                      <option value="Sedentary">Sedentary</option>
                      <option value="Light">Light</option>
                      <option value="Moderate">Moderate</option>
                      <option value="High">High</option>
                      <option value="Very High">Very High</option>
                    </select>
                  </div>
                  <div className="space-y-2.5">
                    <Label className="text-slate-700 font-medium text-sm">Goal</Label>
                    <select
                      className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-slate-900 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition"
                      value={createData.goal}
                      onChange={(e) => setCreateData({ ...createData, goal: e.target.value })}
                    >
                      <option value="">Select...</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="General Health">General Health</option>
                      <option value="Endurance">Endurance</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Label className="text-slate-700 font-medium text-sm">Recommended Calories</Label>
                  <Input
                    type="number"
                    value={createData.recommended_calories}
                    onChange={(e) => setCreateData({ ...createData, recommended_calories: e.target.value })}
                    className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
                    placeholder="2000"
                  />
                </div>

                <div className="space-y-2.5">
                  <Label className="text-slate-700 font-medium text-sm">Meal Plan</Label>
                  <Textarea
                    value={createData.meal_plan}
                    onChange={(e) => setCreateData({ ...createData, meal_plan: e.target.value })}
                    placeholder="Enter detailed meal plan..."
                    rows={5}
                    className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400 resize-none"
                  />
                </div>

                <div className="space-y-2.5">
                  <Label className="text-slate-700 font-medium text-sm">Health Analysis</Label>
                  <Textarea
                    value={createData.health_analysis}
                    onChange={(e) => setCreateData({ ...createData, health_analysis: e.target.value })}
                    placeholder="Enter health analysis..."
                    rows={4}
                    className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400 resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    className="flex-1 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-medium transition shadow-sm"
                    onClick={handleCreatePlan}
                    disabled={creating}
                  >
                    {creating && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                    {creating ? "Creating..." : "Create Plan"}
                  </Button>
                  <Button
                    className="flex-1 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition shadow-sm"
                    onClick={() => setIsCreateDialogOpen(false)}
                    disabled={creating}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        {error && (
          <Alert variant="destructive" className="mb-6 bg-red-50 border-red-200">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-800">{error}</AlertDescription>
          </Alert>
        )}

        <div className="mb-6 relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <Input
            placeholder="Search by user name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-slate-50 border-slate-200 focus:bg-white"
          />
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50 border-b border-slate-200">
              <TableRow>
                <TableHead className="text-slate-700 font-semibold">User</TableHead>
                <TableHead className="text-slate-700 font-semibold">Email</TableHead>
                <TableHead className="text-slate-700 font-semibold">BMI</TableHead>
                <TableHead className="text-slate-700 font-semibold">Goal</TableHead>
                <TableHead className="text-slate-700 font-semibold">Calories</TableHead>
                <TableHead className="text-slate-700 font-semibold">Created</TableHead>
                <TableHead className="text-right text-slate-700 font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    <div className="flex items-center justify-center gap-2 text-slate-600">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading plans...
                    </div>
                  </TableCell>
                </TableRow>
              ) : filteredPlans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                    {search ? "No plans match your search" : "No nutrition plans found"}
                  </TableCell>
                </TableRow>
              ) : (
                filteredPlans.map((plan) => (
                  <TableRow key={plan.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                    <TableCell className="font-medium text-slate-900">{plan.user_name}</TableCell>
                    <TableCell className="text-sm text-slate-600">{plan.user_email}</TableCell>
                    <TableCell className="text-slate-700">{plan.bmi?.toFixed(1) || "—"}</TableCell>
                    <TableCell className="text-sm text-slate-700">{plan.goal || "—"}</TableCell>
                    <TableCell className="text-slate-700">
                      {plan.recommended_calories ? `${plan.recommended_calories} kcal` : "—"}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {plan.created_at ? new Date(plan.created_at).toLocaleDateString() : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Dialog
                          open={isEditDialogOpen && selectedPlan?.id === plan.id}
                          onOpenChange={setIsEditDialogOpen}
                        >
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-slate-600 hover:text-blue-600"
                              onClick={() => handleEditOpen(plan)}
                            >
                              <Edit2 size={16} />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-white rounded-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-lg font-semibold text-slate-900">
                                Edit Nutrition Plan - {selectedPlan?.user_name}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-5 py-6">
                              <div className="space-y-2.5">
                                <Label className="text-slate-700 font-medium text-sm">Recommended Calories</Label>
                                <Input
                                  type="number"
                                  value={editData.recommended_calories}
                                  onChange={(e) => setEditData({ ...editData, recommended_calories: e.target.value })}
                                  className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
                                  placeholder="2000"
                                />
                              </div>
                              <div className="space-y-2.5">
                                <Label className="text-slate-700 font-medium text-sm">Meal Plan</Label>
                                <Textarea
                                  value={editData.meal_plan}
                                  onChange={(e) => setEditData({ ...editData, meal_plan: e.target.value })}
                                  placeholder="Enter detailed meal plan..."
                                  rows={6}
                                  className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400 resize-none"
                                />
                              </div>
                              <div className="space-y-2.5">
                                <Label className="text-slate-700 font-medium text-sm">Health Analysis</Label>
                                <Textarea
                                  value={editData.health_analysis}
                                  onChange={(e) => setEditData({ ...editData, health_analysis: e.target.value })}
                                  placeholder="Enter health analysis..."
                                  rows={4}
                                  className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400 resize-none"
                                />
                              </div>
                              <div className="flex gap-3 pt-4">
                                <Button
                                  className="flex-1 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-medium transition shadow-sm"
                                  onClick={handleSaveChanges}
                                >
                                  Save Changes
                                </Button>
                                <Button
                                  className="flex-1 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition shadow-sm"
                                  onClick={() => setIsEditDialogOpen(false)}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleDeletePlan(plan.id)}
                          disabled={deleting === plan.id}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 p-3 bg-cyan-50 border border-cyan-200 rounded-lg">
          <p className="text-sm text-cyan-900">
            Total: <span className="font-semibold">{plans.length}</span> nutrition plan{plans.length !== 1 ? "s" : ""}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
