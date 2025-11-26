import { type NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

// Helper fetch với timeout
async function fetchWithTimeout(resource: string, options: any = {}, timeout = 5000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(id);
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] User login request received");

    const body = await request.json();
    console.log("[v0] Login body:", { email: body.email });

    const response = await fetchWithTimeout(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }, 10000); // timeout 10s

    console.log("[v0] Backend response status:", response.status);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: "Login failed" }));
      console.log("[v0] Backend error:", errorData);
      return NextResponse.json(errorData, { status: response.status });
    }

    const data = await response.json();
    console.log("[v0] Login successful, token received");
    return NextResponse.json(data);

  } catch (error: any) {
    if (error.name === "AbortError") {
      console.error("[v0] Login fetch timeout");
      return NextResponse.json({ detail: "Login request timed out" }, { status: 504 });
    }
    console.error("[v0] Login error:", error);
    return NextResponse.json({ detail: error instanceof Error ? error.message : "Server error" }, { status: 500 });
  }
}
