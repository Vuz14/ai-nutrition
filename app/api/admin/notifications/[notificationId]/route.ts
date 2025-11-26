import { type NextRequest, NextResponse } from "next/server"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"

export async function PUT(request: NextRequest, { params }: { params: { notificationId: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    const { action } = await request.json()

    let url = `${API_BASE_URL}/api/admin/notifications/${params.notificationId}`

    if (action === "read") {
      url += "/read"
    } else if (action === "read-all") {
      url = `${API_BASE_URL}/api/admin/notifications/read-all`
    }

    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })

    if (!response.ok) {
      const error = await response.json()
      return NextResponse.json(error, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.log("[v0] Update notification error:", error)
    return NextResponse.json({ detail: "Internal server error" }, { status: 500 })
  }
}
