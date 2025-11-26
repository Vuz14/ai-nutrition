"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { GradientButton } from "@/components/ui/GradientButton"
import { InputField } from "@/components/ui/InputField"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/hooks/useAuth"
import { getUserProfile, updateUserProfile } from "@/lib/services/api"

export default function ProfilePage() {
  const router = useRouter()
  const { toast } = useToast()
  const { user: authUser, loading: authLoading } = useAuth()
  const [loading, setLoading] = useState(false)
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    email: "",
    full_name: "",
    gender: "",
    age: "",
    height: "",
    weight: "",
    activity_level: "moderate",
    goal: "maintain",
    avatar_url: "",
  })

  useEffect(() => {
    if (authLoading) return

    if (!authUser) {
      router.push("/login")
      return
    }

    const fetchProfile = async () => {
      try {
        const profile = await getUserProfile()
        setFormData({
          email: profile.email || authUser.email || "",
          full_name: profile.full_name || "",
          gender: profile.gender || "",
          age: profile.age?.toString() || "",
          height: profile.height?.toString() || "",
          weight: profile.weight?.toString() || "",
          activity_level: profile.activity_level || "moderate",
          goal: profile.goal || "maintain",
          avatar_url: profile.avatar_url || "",
        })
        if (profile.avatar_url) {
          setPreviewAvatar(profile.avatar_url)
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load profile",
          variant: "destructive",
        })
      }
    }

    fetchProfile()
  }, [authUser, authLoading, router, toast])

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setPreviewAvatar(result)
        setFormData({ ...formData, avatar_url: result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await updateUserProfile({
        email: formData.email,
        full_name: formData.full_name,
        gender: formData.gender,
        age: formData.age ? Number.parseInt(formData.age) : null,
        height: formData.height ? Number.parseFloat(formData.height) : null,
        weight: formData.weight ? Number.parseFloat(formData.weight) : null,
        activity_level: formData.activity_level,
        goal: formData.goal,
        avatar_url: formData.avatar_url,
      })

      toast({
        title: "Success",
        description: "Profile updated successfully!",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update profile",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user")
    router.push("/login")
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
        <SectionTitle title="My Profile" subtitle="Update your personal information and health goals" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AppleCard className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Profile Picture</h3>
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center overflow-hidden">
                      {previewAvatar ? (
                        <img
                          src={previewAvatar || "/placeholder.svg"}
                          alt="Avatar"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-4xl text-white font-semibold">
                          {formData.full_name?.charAt(0)?.toUpperCase() || "U"}
                        </span>
                      )}
                    </div>
                    <div>
                      <label className="block">
                        <span className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full cursor-pointer transition-colors">
                          Upload Avatar
                        </span>
                        <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                      </label>
                      <p className="text-sm text-gray-600 mt-2">JPG, PNG or GIF (max 5MB)</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
                  <div className="space-y-5">
                    <InputField
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      disabled
                    />

                    <InputField
                      label="Full Name"
                      type="text"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      placeholder="John Doe"
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <InputField
                      label="Age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="25"
                    />

                    <InputField
                      label="Height (cm)"
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                      placeholder="175"
                    />

                    <InputField
                      label="Weight (kg)"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      placeholder="70"
                    />
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Health Goals</h3>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                      <select
                        value={formData.activity_level}
                        onChange={(e) => setFormData({ ...formData, activity_level: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                      >
                        <option value="sedentary">Sedentary (little exercise)</option>
                        <option value="light">Lightly active (1-3 days/week)</option>
                        <option value="moderate">Moderately active (3-5 days/week)</option>
                        <option value="active">Very active (6-7 days/week)</option>
                        <option value="veryActive">Extremely active (physical job)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
                      <select
                        value={formData.goal}
                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
                      >
                        <option value="lose">Lose Weight</option>
                        <option value="maintain">Maintain Weight</option>
                        <option value="gain">Gain Weight</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <GradientButton type="submit" variant="pink" className="flex-1" disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </GradientButton>
                  <GradientButton type="button" variant="cyan" className="flex-1" onClick={handleLogout}>
                    Logout
                  </GradientButton>
                </div>
              </form>
            </AppleCard>
          </div>

          {/* Quick Info Sidebar */}
          <div>
            <AppleCard className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{formData.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Member Since</p>
                  <p className="font-medium text-gray-900">
                    {authUser?.created_at ? new Date(authUser.created_at).toLocaleDateString() : "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Updated</p>
                  <p className="font-medium text-gray-900">
                    {authUser?.updated_at ? new Date(authUser.updated_at).toLocaleDateString() : "N/A"}
                  </p>
                </div>
              </div>
            </AppleCard>
          </div>
        </div>
      </main>
    </div>
  )
}
