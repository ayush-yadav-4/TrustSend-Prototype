import { NextResponse } from "next/server"
import { evaluateRisk, type EvaluateInput } from "@/lib/risk-engine"

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as EvaluateInput

    const result = evaluateRisk(body)

    return NextResponse.json(result)
  } catch (err) {
    console.error("[risk/evaluate] error", err)
    return NextResponse.json(
      { success: false, error: "Risk evaluation failed" },
      { status: 500 }
    )
  }
}
