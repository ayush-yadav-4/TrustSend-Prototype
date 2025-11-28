import { NextResponse } from "next/server"
import { authenticate, createToken, setSessionCookie } from "@/lib/auth-utils"

export async function POST(req: Request) {
  try {
    const { identifier, password } = await req.json()

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, error: "Email/username and password are required" },
        { status: 400 }
      )
    }

    const result = await authenticate(identifier, password)

    if (!result.success || !result.user) {
      return NextResponse.json(
        { success: false, error: result.error || "Invalid credentials" },
        { status: 401 }
      )
    }

    // Create and set session
    const token = await createToken(result.user)
    await setSessionCookie(token)

    return NextResponse.json({
      success: true,
      user: result.user,
    })
  } catch (error) {
    console.error("[Login] Error:", error)
    return NextResponse.json(
      { success: false, error: "Login failed" },
      { status: 500 }
    )
  }
}