import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] User login request received")

    const body = await request.json()
    console.log("[v0] Login body:", { email: body.email })

    const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    console.log("[v0] Backend response status:", response.status)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: "Login failed" }))
      console.log("[v0] Backend error:", errorData)
      return NextResponse.json(errorData, { status: response.status })
    }

    const data = await response.json()
    console.log("[v0] Login successful, token received")
    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ detail: error instanceof Error ? error.message : "Server error" }, { status: 500 })
  }
}
