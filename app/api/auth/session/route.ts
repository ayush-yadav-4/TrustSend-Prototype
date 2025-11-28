import { NextResponse } from "next/server"
import { getSession } from "@/lib/auth-utils"

export async function GET() {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ user: null })
    }

    return NextResponse.json({ user: session })
  } catch (error) {
    console.error("[Session] Error:", error)
    return NextResponse.json({ user: null })
  }
}