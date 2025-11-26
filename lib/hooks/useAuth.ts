"use client"

import { useEffect, useState } from "react"

export interface User {
  id: number
  email: string
  full_name: string
  gender?: string
  age?: number
  height?: number
  weight?: number
  activity_level?: string
  goal?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load from localStorage
    const savedToken = localStorage.getItem("auth_token")
    const savedUser = localStorage.getItem("user")

    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem("auth_token")
    localStorage.removeItem("user")
    setToken(null)
    setUser(null)
  }

  return { user, token, loading, logout }
}
