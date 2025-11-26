import { type NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export async function GET(request: NextRequest, { params }: { params: { planId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    const response = await fetch(`${API_BASE_URL}/api/admin/nutrition/${params.planId}`, {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
    if (!response.ok) {
      return NextResponse.json({ detail: "Nutrition plan not found" }, { status: response.status })
    }
    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.log("[v0] Get nutrition plan error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { planId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    const body = await request.json()
    const response = await fetch(`${API_BASE_URL}/api/admin/nutrition/${params.planId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    })
    const data = await response.json()
    return NextResponse.json(data, { status: response.ok ? 200 : response.status })
  } catch (error) {
    console.log("[v0] Update nutrition plan error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { planId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    const response = await fetch(`${API_BASE_URL}/api/admin/nutrition/${params.planId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
    const data = await response.json()
    return NextResponse.json(data, { status: response.ok ? 200 : response.status })
  } catch (error) {
    console.log("[v0] Delete nutrition plan error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}
