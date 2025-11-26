import { type NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, password } = body

    console.log("[v0] Login attempt with username:", username)
    console.log("[v0] Using API_BASE_URL:", API_BASE_URL)

    if (!username || !password) {
      return NextResponse.json({ detail: "Username and password are required" }, { status: 400 })
    }

    const loginUrl = `${API_BASE_URL}/admin-auth/login`
    console.log("[v0] Calling backend at:", loginUrl)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000) // 10 second timeout

    const response = await fetch(loginUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
      signal: controller.signal,
    })

    clearTimeout(timeout)

    console.log("[v0] Backend response status:", response.status)

    if (!response.ok) {
      const errorData = await response.json()
      console.log("[v0] Backend error:", errorData)
      return NextResponse.json(errorData, { status: response.status })
    }

    const data = await response.json()
    console.log("[v0] Login successful")
    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    console.log("[v0] Admin login error:", error)
    if (error instanceof Error && error.name === "AbortError") {
      return NextResponse.json(
        { detail: "Backend connection timeout - ensure backend is running on port 8000" },
        { status: 504 },
      )
    }
    return NextResponse.json(
      { detail: `Authentication failed: ${error instanceof Error ? error.message : "Unknown error"}` },
      { status: 500 },
    )
  }
}
