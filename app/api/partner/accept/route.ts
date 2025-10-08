import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { txId, accepted, userSig } = body

    if (!txId || !accepted) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    // In a real app, we'd store the acceptance in a database
    return NextResponse.json({
      ok: true,
      redirect: `/demo/review?insured=true&txId=${txId}`,
    })
  } catch (error) {
    console.error("[v0] Terms acceptance error:", error)
    return NextResponse.json({ error: "Failed to process acceptance" }, { status: 500 })
  }
}
