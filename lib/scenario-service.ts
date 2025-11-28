import { connectToDatabase } from "./mongodb"
import scenarios from "@/TrustSend_scenarios_updated_with_plain_passwords.json"

export interface ScenarioData {
  scenario_id: string
  label: string
  edge_case_tags?: string
  user_id: string
  platform: string
  amount: number
  currency: string
  transaction_type: "friends" | "goods"
  note: string
  created_at: string
  prior_relationship: boolean
  recipient_handle: string
  recipient_email: string
  recipient_phone: string
  account_age_days: number
  recipient_verified: boolean
  fan_in_24h: number
  fan_out_24h: number
  on_watchlist: boolean
  sanctions_match: boolean
  prior_disputes: number
  actor_median_amount: number
  actor_home_region: string
  device_region: string
  device_ip_reputation: string
  device_jailbroken: boolean
  device_new: boolean
  device_sim_swap: boolean
  score: number
  band: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
  action: "ALLOW" | "ALLOW_WITH_WARNING" | "REQUIRE_INSURANCE" | "BLOCK"
  premium_percent: number | null
  premium_amount: number | null
  reasons_json: string
  // Auth fields (ignored in risk engine)
  username?: string
  password?: string
  password_plain?: string
  // Governance fields
  last_updated?: string
  confidence?: number
}

// Filter only valid scenarios (must have scenario_id and recipient identifiers)
const scenarioData: ScenarioData[] = (Array.isArray(scenarios) ? scenarios : [])
  .filter((s: any) => 
    s.scenario_id && 
    (s.recipient_handle || s.recipient_email || s.recipient_phone)
  ) as ScenarioData[]

console.log(`[ScenarioService] Loaded ${scenarioData.length} valid scenarios`)

// ============================================
// LOOKUP FUNCTIONS
// ============================================

export function findAllMatchesByIdentifier(identifier?: string): ScenarioData[] {
  if (!identifier) return []
  const normalized = identifier.toLowerCase().trim()
  
  return scenarioData.filter((s) =>
    s.recipient_handle?.toLowerCase() === normalized ||
    s.recipient_email?.toLowerCase() === normalized ||
    s.recipient_phone === identifier
  )
}

export async function findScenarioByIdentifier(identifier: string): Promise<ScenarioData | null> {
  const matches = findAllMatchesByIdentifier(identifier)
  if (!matches.length) return null
  
  // Return first match (basic selection)
  return matches[0]
}

export async function getScenarioById(scenarioId: string): Promise<ScenarioData | null> {
  return scenarioData.find((s) => s.scenario_id === scenarioId) || null
}

export function parseReasons(s: ScenarioData): { code: string; label: string; points: number }[] {
  try {
    const arr = JSON.parse(s.reasons_json || "[]")
    return Array.isArray(arr) 
      ? arr.map((r: any) => ({ 
          code: r.code || "UNKNOWN", 
          label: r.label || "Unknown reason", 
          points: r.points ?? 0 
        }))
      : []
  } catch {
    return []
  }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const findScenarioByRecipient = findScenarioByIdentifier

export async function getRandomScenario(): Promise<ScenarioData | null> {
  if (scenarioData.length === 0) return null
  const randomIndex = Math.floor(Math.random() * scenarioData.length)
  return scenarioData[randomIndex]
}

export function getAllScenarioHandles(): string[] {
  return scenarioData
    .map(s => s.recipient_handle)
    .filter(Boolean)
}

export function getScenarioCount(): number {
  return scenarioData.length
}

/**
 * Get all scenarios (paginated)
 */
export async function getAllScenarios(
  page: number = 1,
  limit: number = 10
): Promise<{ scenarios: ScenarioData[]; total: number }> {
  try {
    const { db } = await connectToDatabase()
    const skip = (page - 1) * limit

    const scenarios = await db
      .collection("scenarios")
      .find({})
      .skip(skip)
      .limit(limit)
      .toArray()

    const total = await db.collection("scenarios").countDocuments({})

    return {
      scenarios: scenarios as unknown as ScenarioData[],
      total,
    }
  } catch (error) {
    console.error("[Scenario] Error fetching all scenarios:", error)
    return { scenarios: [], total: 0 }
  }
}

