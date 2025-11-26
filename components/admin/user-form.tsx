"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle } from "lucide-react"
import { createUser } from "@/lib/services/admin-api"

interface UserFormProps {
  onClose: () => void
}

export default function UserForm({ onClose }: UserFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    full_name: "",
    password: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    activity_level: "",
    goal: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError(null)

      if (!formData.email || !formData.full_name || !formData.password) {
        throw new Error("Email, full name, and password are required")
      }

      await createUser({
        email: formData.email,
        full_name: formData.full_name,
        password: formData.password,
        age: formData.age ? Number.parseInt(formData.age) : null,
        gender: formData.gender || null,
        height: formData.height ? Number.parseFloat(formData.height) : null,
        weight: formData.weight ? Number.parseFloat(formData.weight) : null,
        activity_level: formData.activity_level || null,
        goal: formData.goal || null,
      })
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create user")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 py-6 px-1">
      {error && (
        <Alert variant="destructive" className="bg-red-50 border-red-200">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-red-800">{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Full Name *</Label>
          <Input
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            placeholder="John Doe"
            className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
            required
          />
        </div>
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Email *</Label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
            required
          />
        </div>
      </div>

      <div className="space-y-2.5">
        <Label className="text-slate-700 font-medium text-sm">Password *</Label>
        <Input
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          placeholder="••••••••"
          className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Age</Label>
          <Input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            placeholder="25"
            className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
          />
        </div>
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Gender</Label>
          <select
            className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-slate-900 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition"
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
          >
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Height (cm)</Label>
          <Input
            type="number"
            value={formData.height}
            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
            placeholder="180"
            className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
          />
        </div>
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Weight (kg)</Label>
          <Input
            type="number"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            placeholder="75"
            className="bg-white border border-slate-200 text-slate-900 rounded-xl focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <Label className="text-slate-700 font-medium text-sm">Activity Level</Label>
          <select
            className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-slate-900 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 focus:ring-opacity-50 shadow-sm transition"
            value={formData.activity_level}
            onChange={(e) => setFormData({ ...formData, activity_level: e.target.value })}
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
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
          >
            <option value="">Select...</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Muscle Gain">Muscle Gain</option>
            <option value="General Health">General Health</option>
            <option value="Endurance">Endurance</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="submit"
          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-medium transition shadow-sm"
          disabled={loading}
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
          {loading ? "Creating..." : "Create User"}
        </Button>
        <Button
          type="button"
          className="flex-1 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition shadow-sm"
          onClick={onClose}
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
