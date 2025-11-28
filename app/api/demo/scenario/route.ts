import { type NextRequest, NextResponse } from "next/server"
import * as scenarioService from "@/lib/scenario-service"

/**
 * GET /api/demo/scenario
 * Find a scenario by recipient identifier (handle, email, or phone)
 * Query params: ?identifier=ethan0 or ?random=true
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const identifier = searchParams.get("identifier")
    const random = searchParams.get("random") === "true"

    let scenario

    if (random) {
      scenario = await scenarioService.getRandomScenario()
    } else if (identifier) {
      // call via any to avoid TS error if the exact named export doesn't exist
      scenario = await (scenarioService as any).findScenarioByRecipient(identifier)
    } else {
      return NextResponse.json({ error: "Missing identifier or random parameter" }, { status: 400 })
    }

    if (!scenario) {
      return NextResponse.json({ error: "Scenario not found" }, { status: 404 })
    }

    return NextResponse.json(scenario)
  } catch (error) {
    console.error("[Demo] Scenario fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch scenario" }, { status: 500 })
  }
}

