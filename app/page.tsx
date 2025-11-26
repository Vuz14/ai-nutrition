"use client"

import Link from "next/link"
import Navigation from "@/components/Navigation"
import { AppleCard } from "@/components/ui/AppleCard"
import { GradientButton } from "@/components/ui/GradientButton"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 to-white">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center py-16 space-y-6">
          <h1 className="text-5xl md:text-6xl font-semibold text-gray-900 text-balance">Your Health, Perfected</h1>
          <p className="text-xl text-gray-600 text-pretty max-w-2xl mx-auto">
            Track your health metrics, analyze your nutrition, and get personalized advice to achieve your fitness goals
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-8">
            <Link href="/bmi">
              <GradientButton variant="pink">Calculate BMI</GradientButton>
            </Link>
            <Link href="/food-analysis">
              <GradientButton variant="cyan">Analyze Food</GradientButton>
            </Link>
            <Link href="/dashboard">
              <GradientButton variant="purple">View Dashboard</GradientButton>
            </Link>
          </div>
        </section>

        {/* Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-16">
          <AppleCard interactive className="p-8">
            <div className="bg-gradient-to-br from-pink-200 to-pink-100 rounded-2xl w-16 h-16 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Health Metrics</h3>
            <p className="text-gray-600">Calculate BMI, TDEE, and get comprehensive health assessment</p>
          </AppleCard>

          <AppleCard interactive className="p-8">
            <div className="bg-gradient-to-br from-cyan-200 to-teal-200 rounded-2xl w-16 h-16 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Food Analysis</h3>
            <p className="text-gray-600">Upload images and get instant calorie and macro analysis</p>
          </AppleCard>

          <AppleCard interactive className="p-8">
            <div className="bg-gradient-to-br from-purple-200 to-slate-200 rounded-2xl w-16 h-16 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Advice</h3>
            <p className="text-gray-600">Get personalized nutrition and workout recommendations</p>
          </AppleCard>
        </section>
      </main>
    </div>
  )
}
