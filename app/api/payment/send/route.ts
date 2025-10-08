import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { txId, insured } = body

    if (!txId) {
      return NextResponse.json({ error: "Transaction ID required" }, { status: 400 })
    }

    // Simulate payment processing
    const confirmationId = `conf_${Math.random().toString(36).substr(2, 9)}`

    return NextResponse.json({
      status: "success",
      confirmationId,
      insured: insured || false,
    })
  } catch (error) {
    console.error("[v0] Payment send error:", error)
    return NextResponse.json({ error: "Failed to process payment" }, { status: 500 })
  }
}
