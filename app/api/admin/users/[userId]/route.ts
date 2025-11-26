import { type NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    const response = await fetch(`${API_BASE_URL}/api/admin/users/${params.userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })

    if (!response.ok) {
      return NextResponse.json({ detail: "User not found" }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.log("[v0] Get user error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    const body = await request.json()

    const response = await fetch(`${API_BASE_URL}/api/admin/users/${params.userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const error = await response.json()
      return NextResponse.json(error, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.log("[v0] Update user error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")

    const response = await fetch(`${API_BASE_URL}/api/admin/users/${params.userId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })

    if (!response.ok) {
      const error = await response.json()
      return NextResponse.json(error, { status: response.status })
    }

    return NextResponse.json({ message: "User deleted successfully" })
  } catch (error) {
    console.log("[v0] Delete user error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}
