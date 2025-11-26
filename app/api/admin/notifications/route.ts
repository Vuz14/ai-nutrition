import { type NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    const searchParams = request.nextUrl.searchParams
    const queryString = new URLSearchParams()

    searchParams.forEach((value, key) => {
      queryString.append(key, value)
    })

    const response = await fetch(`${API_BASE_URL}/api/admin/notifications?${queryString}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })

    if (!response.ok) {
      return NextResponse.json({ detail: "Failed to fetch notifications" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.log("[v0] Get notifications error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}
