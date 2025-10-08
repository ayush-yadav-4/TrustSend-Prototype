import { type NextRequest, NextResponse } from "next/server"
import { evaluateRisk, type EvalInput } from "@/lib/risk-engine"

export async function POST(request: NextRequest) {
  try {
    const input: EvalInput = await request.json()

    // Validate input
    if (!input.user || !input.recipient || !input.transaction) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const result = evaluateRisk(input)

    return NextResponse.json(result)
  } catch (error) {
    console.error("[v0] Risk evaluation error:", error)
    return NextResponse.json({ error: "Failed to evaluate risk" }, { status: 500 })
  }
}
