"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  AlertCircle, 
  CheckCircle, 
  AlertTriangle, 
  AlertOctagon,
  Shield,
  Info,
  ArrowLeft,
  ArrowRight
} from "lucide-react"

interface RiskReason {
  code: string
  label: string
  points: number
}

interface RiskData {
  txId: string
  score: number
  band: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
  action: string
  premium_percent: number | null
  premium_amount: number | null
  reasons: RiskReason[]
  platform?: string
  amount?: number
  matchedScenarioId: string | null
  blended: boolean
}

export default function RiskPage() {
  const router = useRouter()
  const { user, status } = useAuth()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [risk, setRisk] = useState<RiskData | null>(null)
  const [transaction, setTransaction] = useState<any | null>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!mounted) return
    if (status === "loading") return
    if (!user) {
      router.push("/auth/signin")
      return
    }

    const r = sessionStorage.getItem("riskData")
    const t = sessionStorage.getItem("transactionData")
    if (!r || !t) {
      router.push("/demo/recipient")
      return
    }
    setRisk(JSON.parse(r))
    setTransaction(JSON.parse(t))
  }, [mounted, status, user, router])

  if (!mounted || status === "loading") {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        theme === "dark" ? "bg-slate-900" : "bg-slate-50"
      }`}>
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!risk || !transaction) return null

  const getRiskIcon = (band: string) => {
    switch (band) {
      case "CRITICAL": return <AlertOctagon className="h-10 w-10 text-red-500" />
      case "HIGH": return <AlertTriangle className="h-10 w-10 text-orange-500" />
      case "MEDIUM": return <AlertCircle className="h-10 w-10 text-yellow-500" />
      default: return <CheckCircle className="h-10 w-10 text-green-500" />
    }
  }

  const getBandColor = (band: string) => {
    switch (band) {
      case "CRITICAL": return "bg-red-500"
      case "HIGH": return "bg-orange-500"
      case "MEDIUM": return "bg-yellow-500"
      default: return "bg-green-500"
    }
  }

  const getActionLabel = (action: string) => {
    switch (action) {
      case "BLOCK": return "Transaction Blocked"
      case "REQUIRE_INSURANCE": return "Insurance Recommended"
      case "ALLOW_WITH_WARNING": return "Proceed with Caution"
      default: return "Transaction Allowed"
    }
  }

  return (
    <div className={`min-h-screen p-6 ${theme === "dark" ? "bg-slate-900" : "bg-slate-50"}`}>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-medium ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Step 3 of 4
            </span>
            <span className="text-sm text-slate-400">Risk Assessment</span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden ${theme === "dark" ? "bg-slate-700" : "bg-slate-200"}`}>
            <div className="h-full w-3/4 bg-blue-500 rounded-full" />
          </div>
        </div>

        {/* Risk Score Card */}
        <Card className={`p-6 ${
          theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
        }`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                Risk Assessment
              </h2>
              <p className="text-sm text-slate-400 mt-1">TX ID: {risk.txId}</p>
            </div>
            {getRiskIcon(risk.band)}
          </div>

          {/* Score Display */}
          <div className="flex items-center gap-6 mb-6">
            <div className="text-center">
              <div className={`text-5xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                {risk.score}
              </div>
              <div className="text-sm text-slate-400">Risk Score</div>
            </div>
            <div className="flex-1">
              <div className={`h-4 rounded-full overflow-hidden ${theme === "dark" ? "bg-slate-700" : "bg-slate-200"}`}>
                <div 
                  className={`h-full ${getBandColor(risk.band)} transition-all duration-500`}
                  style={{ width: `${Math.min(100, risk.score)}%` }}
                />
              </div>
              <div className="flex justify-between mt-1 text-xs text-slate-400">
                <span>0</span>
                <span>25</span>
                <span>60</span>
                <span>100</span>
              </div>
            </div>
          </div>

          {/* Band & Action */}
          <div className="flex items-center gap-3 mb-4">
            <Badge className={`${getBandColor(risk.band)} text-white px-3 py-1`}>
              {risk.band}
            </Badge>
            <span className={`text-sm font-medium ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
              {getActionLabel(risk.action)}
            </span>
          </div>

          {/* Source Info */}
          <div className={`text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-400"} flex items-center gap-2`}>
            <Info className="h-3 w-3" />
            {risk.matchedScenarioId ? (
              <span>
                Matched scenario: {risk.matchedScenarioId}
                {risk.blended && " (blended with current input)"}
              </span>
            ) : (
              <span>Evaluated using heuristic rules</span>
            )}
          </div>
        </Card>

        {/* Reasons Card */}
        <Card className={`p-6 ${
          theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
        }`}>
          <h3 className={`font-semibold mb-4 flex items-center gap-2 ${
            theme === "dark" ? "text-white" : "text-slate-900"
          }`}>
            <Shield className="h-5 w-5" />
            Risk Factors ({risk.reasons.length})
          </h3>
          
          {risk.reasons.length === 0 ? (
            <p className="text-sm text-slate-400">No risk factors detected.</p>
          ) : (
            <div className="space-y-2">
              {risk.reasons.map((reason, idx) => (
                <div 
                  key={idx}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    theme === "dark" ? "bg-slate-700/50" : "bg-slate-50"
                  }`}
                >
                  <div>
                    <p className={`text-sm font-medium ${theme === "dark" ? "text-slate-200" : "text-slate-700"}`}>
                      {reason.label}
                    </p>
                    <p className="text-xs text-slate-400">{reason.code}</p>
                  </div>
                  <Badge variant={reason.points > 0 ? "destructive" : "secondary"} className="text-xs">
                    {reason.points > 0 ? "+" : ""}{reason.points} pts
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Insurance Card */}
        {risk.band !== "CRITICAL" && (
          <Card className={`p-6 ${
            theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
          }`}>
            <h3 className={`font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Insurance Option
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Premium for ${risk.amount?.toFixed(2) || "0.00"}</p>
                <p className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                  ${(risk.premium_amount || 0).toFixed(2)}
                </p>
                <p className="text-xs text-slate-400">
                  {((risk.premium_percent || 0) * 100).toFixed(2)}% of transaction
                </p>
              </div>
              <Button 
                className="bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  sessionStorage.setItem("wantInsurance", "true")
                  router.push("/demo/review")
                }}
              >
                Add Protection
              </Button>
            </div>
          </Card>
        )}

        {/* CRITICAL Warning */}
        {risk.band === "CRITICAL" && (
          <Card className={`p-6 border-red-500 ${
            theme === "dark" ? "bg-red-950/30" : "bg-red-50"
          }`}>
            <div className="flex items-start gap-3">
              <AlertOctagon className="h-6 w-6 text-red-500 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-red-500 mb-1">Transaction Blocked</h3>
                <p className={`text-sm ${theme === "dark" ? "text-red-300" : "text-red-700"}`}>
                  This transaction has been flagged as extremely high risk and cannot proceed. 
                  Multiple fraud indicators were detected.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="flex justify-between pt-4">
          <Button 
            variant="outline" 
            onClick={() => router.push("/demo/details")}
            className={theme === "dark" ? "border-slate-600 text-slate-300 hover:bg-slate-800" : ""}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          {risk.band !== "CRITICAL" && (
            <Button 
              onClick={() => {
                sessionStorage.setItem("wantInsurance", "false")
                router.push("/demo/review")
              }}
              variant="outline"
              className={theme === "dark" ? "border-slate-600" : ""}
            >
              Skip Insurance
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
