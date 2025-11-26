"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/hooks/useAuth"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function Navigation() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  if (!mounted || loading) {
    return (
      <nav
        className={`sticky top-0 z-50 border-b border-border shadow-sm transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md" : "bg-card"
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="font-bold text-2xl text-primary">
            HealthAI
          </Link>
        </div>
      </nav>
    )
  }

  return (
    <nav
      className={`sticky top-0 z-50 border-b border-border shadow-sm transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md" : "bg-card"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          <Link href="/" className="font-bold text-2xl text-primary">
            HealthAI
          </Link>

          <div className="flex items-center gap-6 overflow-x-auto">
            {user ? (
              <>
                <Link
                  href="/bmi"
                  className="text-sm font-medium text-foreground hover:text-primary transition relative pb-1 group whitespace-nowrap"
                >
                  BMI & Health
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
                <Link
                  href="/food-analysis"
                  className="text-sm font-medium text-foreground hover:text-primary transition relative pb-1 group whitespace-nowrap"
                >
                  Food Analysis
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
                <Link
                  href="/nutrition-advice"
                  className="text-sm font-medium text-foreground hover:text-primary transition relative pb-1 group whitespace-nowrap"
                >
                  Advice
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-foreground hover:text-primary transition relative pb-1 group whitespace-nowrap"
                >
                  Dashboard
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
                <Link
                  href="/history"
                  className="text-sm font-medium text-foreground hover:text-primary transition relative pb-1 group whitespace-nowrap"
                >
                  History
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition ml-auto"
                      aria-label="User menu"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                        {user.full_name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <span className="text-sm font-medium hidden sm:inline truncate max-w-[100px]">
                        {user.full_name?.split(" ")[0] || "User"}
                      </span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 bg-white dark:bg-slate-950 border border-border">
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 dark:text-red-400 cursor-pointer">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium hover:text-primary transition whitespace-nowrap">
                  Login
                </Link>
                <Link href="/register" className="text-sm font-medium hover:text-primary transition whitespace-nowrap">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
