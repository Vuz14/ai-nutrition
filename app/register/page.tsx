"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { GradientButton } from "@/components/ui/GradientButton"
import { InputField } from "@/components/ui/InputField"
import { useToast } from "@/hooks/use-toast"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export default function RegisterPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords don't match",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      console.log("[v0] User register attempt:", { email, fullName })
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name: fullName }),
      })

      console.log("[v0] Register response status:", response.status)

      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: "Registration failed" }))
        console.log("[v0] Register error:", error)
        throw new Error(error.detail || "Registration failed")
      }

      const data = await response.json()
      console.log("[v0] Registration successful, storing token")

      localStorage.setItem("auth_token", data.access_token)
      localStorage.setItem("user", JSON.stringify(data.user))

      toast({ title: "Success", description: "Account created successfully!" })
      router.push("/dashboard")
    } catch (error) {
      console.error("[v0] Register catch error:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Registration failed",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-white">
      <Navigation />

      <main className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-80px)]">
        <AppleCard className="p-8 w-full max-w-md">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Create Account</h1>
          <p className="text-gray-600 mb-8">Join HealthAI and start tracking your health</p>

          <form onSubmit={handleRegister} className="space-y-5">
            <InputField
              label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="John Doe"
              required
            />

            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />

            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <InputField
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            <GradientButton type="submit" variant="pink" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Sign Up"}
            </GradientButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </AppleCard>
      </main>
    </div>
  )
}
