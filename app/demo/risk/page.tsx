"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { ArrowRight, ArrowLeft, Shield, CheckCircle } from "lucide-react"
import { RiskBadge } from "@/components/risk-badge"
import { ReasonChips } from "@/components/reason-chips"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { EvalOutput } from "@/lib/risk-engine"

export default function DemoRisk() {
  const router = useRouter()
  const [riskResult, setRiskResult] = useState<EvalOutput | null>(null)
  const [insured, setInsured] = useState(false)
  const [recipient, setRecipient] = useState<any>(null)
  const [transaction, setTransaction] = useState<any>(null)

  useEffect(() => {
    const storedRisk = sessionStorage.getItem("demoRiskResult")
    const storedRecipient = sessionStorage.getItem("demoRecipient")
    const storedTransaction = sessionStorage.getItem("demoTransaction")

    if (!storedRisk || !storedRecipient || !storedTransaction) {
      router.push("/demo/start")
      return
    }

    setRiskResult(JSON.parse(storedRisk))
    setRecipient(JSON.parse(storedRecipient))
    setTransaction(JSON.parse(storedTransaction))
  }, [router])

  const handleContinue = () => {
    if (insured) {
      // Store insurance choice and redirect to partner terms
      sessionStorage.setItem("demoInsured", "true")
      router.push(`/demo/terms?txId=${riskResult?.txId}`)
    } else {
      // Go directly to review
      sessionStorage.setItem("demoInsured", "false")
      router.push("/demo/review")
    }
  }

  if (!riskResult || !recipient || !transaction) {
    return null
  }

  const warningConfig = {
    LOW: {
      title: "Low Risk Detected",
      description: "This transaction looks typical with minimal risk indicators.",
      color: "border-green-500 bg-green-50 dark:bg-green-950/30",
    },
    MEDIUM: {
      title: "Medium Risk Detected",
      description: "Some risk indicators were found. Consider enabling protection for peace of mind.",
      color: "border-amber-500 bg-amber-50 dark:bg-amber-950/30",
    },
    HIGH: {
      title: "High Risk Detected",
      description: "Multiple risk indicators detected. We strongly recommend adding protection before sending.",
      color: "border-red-500 bg-red-50 dark:bg-red-950/30",
    },
  }

  const warning = warningConfig[riskResult.band]

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2">Risk Assessment</h1>
        <p className="text-muted-foreground">Our AI has analyzed this transaction</p>
      </div>

      <div className="space-y-6">
        <Alert className={warning.color}>
          <Shield className="h-5 w-5" />
          <AlertTitle className="text-lg font-semibold">{warning.title}</AlertTitle>
          <AlertDescription className="mt-2">{warning.description}</AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Risk Score</CardTitle>
              <RiskBadge band={riskResult.band} score={riskResult.riskFactor} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-3">Risk Factors Detected</h3>
              <ReasonChips reasons={riskResult.reasons} />
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-2">Transaction Summary</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Recipient:</dt>
                  <dd className="font-medium">
                    {recipient.name} ({recipient.handle})
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Amount:</dt>
                  <dd className="font-medium">${transaction.amount.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Type:</dt>
                  <dd className="font-medium capitalize">
                    {transaction.type === "friends" ? "Friends & Family" : "Goods & Services"}
                  </dd>
                </div>
              </dl>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <CardTitle>TrustSend Protection</CardTitle>
            </div>
            <CardDescription>Add insurance coverage to protect this payment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
              <div>
                <p className="font-semibold">Enable Protection</p>
                <p className="text-sm text-muted-foreground">Premium: ${riskResult.premium.final.toFixed(2)}</p>
              </div>
              <Switch checked={insured} onCheckedChange={setInsured} className="data-[state=checked]:bg-primary" />
            </div>

            {insured && (
              <div className="space-y-3 p-4 border rounded-lg bg-background">
                <h4 className="font-semibold flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  What's Covered
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Authorized payments lost due to fraud or scams</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Nondelivery of goods or services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Coverage limit: ${riskResult.coverage.limit.toLocaleString()}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Zero deductible</span>
                  </li>
                </ul>

                <div className="pt-3 border-t text-xs text-muted-foreground">
                  <p className="mb-1">Premium Calculation:</p>
                  <p>Base rate: ${riskResult.premium.base.toFixed(2)} (0.8% of amount)</p>
                  <p>
                    Risk multiplier: {riskResult.premium.multiplier}x ({riskResult.band} risk)
                  </p>
                  <p className="font-semibold mt-1">Total: ${riskResult.premium.final.toFixed(2)}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button onClick={handleContinue} className="flex-1" size="lg" variant={insured ? "default" : "outline"}>
            {insured ? "Proceed With Insurance" : "Send Without Insurance"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
