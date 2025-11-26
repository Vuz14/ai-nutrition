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

export default function LoginPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      console.log("[v0] User login attempt:", { email })
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      console.log("[v0] Login response status:", response.status)

      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: "Invalid credentials" }))
        console.log("[v0] Login error:", error)
        throw new Error(error.detail || "Invalid credentials")
      }

      const data = await response.json()
      console.log("[v0] Login successful, storing token")

      localStorage.setItem("auth_token", data.access_token)
      localStorage.setItem("user", JSON.stringify(data.user))

      toast({ title: "Success", description: "Login successful!" })
      router.push("/dashboard")
    } catch (error) {
      console.error("[v0] Login catch error:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Login failed",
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
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600 mb-8">Sign in to your HealthAI account</p>

          <form onSubmit={handleLogin} className="space-y-5">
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

            <GradientButton type="submit" variant="pink" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </GradientButton>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link href="/register" className="text-blue-600 hover:underline font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </AppleCard>
      </main>
    </div>
  )
}
