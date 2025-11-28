import { NextResponse } from "next/server"
import { createUser } from "@/lib/user-service"
import { authenticate, createToken, setSessionCookie } from "@/lib/auth-utils"

export async function POST(req: Request) {
  try {
    const { username, email, password, name } = await req.json()

    // Validation
    if (!username || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Username, email, and password are required" },
        { status: 400 }
      )
    }

    if (username.length < 3) {
      return NextResponse.json(
        { success: false, error: "Username must be at least 3 characters" },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters" },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      )
    }

    // Create user
    const result = await createUser({ username, email, password, name })

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      )
    }

    // Auto-login after signup
    const authResult = await authenticate(email, password)
    if (authResult.success && authResult.user) {
      const token = await createToken(authResult.user)
      await setSessionCookie(token)
    }

    return NextResponse.json({
      success: true,
      message: "Account created successfully",
      user: {
        id: String(result.user?._id),
        username: result.user?.username,
        email: result.user?.email,
        name: result.user?.name,
      },
    })
  } catch (error) {
    console.error("[Signup] Error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to create account" },
      { status: 500 }
    )
  }
}