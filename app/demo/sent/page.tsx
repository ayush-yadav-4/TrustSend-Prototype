"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Shield, FileText, RotateCcw } from "lucide-react"
import { RiskBadge } from "@/components/risk-badge"
import Link from "next/link"

export default function DemoSent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const status = searchParams.get("status")
    const risk = searchParams.get("risk") as "LOW" | "MEDIUM" | "HIGH"

    const confirmation = sessionStorage.getItem("demoConfirmation")
    const recipient = sessionStorage.getItem("demoRecipient")
    const transaction = sessionStorage.getItem("demoTransaction")
    const riskResult = sessionStorage.getItem("demoRiskResult")

    if (!confirmation || !recipient || !transaction || !riskResult) {
      router.push("/demo/start")
      return
    }

    setData({
      confirmation: JSON.parse(confirmation),
      recipient: JSON.parse(recipient),
      transaction: JSON.parse(transaction),
      risk: JSON.parse(riskResult),
      status,
      riskBand: risk,
    })
  }, [searchParams, router])

  const handleNewDemo = () => {
    // Clear session storage
    sessionStorage.removeItem("demoUserProfile")
    sessionStorage.removeItem("demoRecipient")
    sessionStorage.removeItem("demoTransaction")
    sessionStorage.removeItem("demoRiskResult")
    sessionStorage.removeItem("demoInsured")
    sessionStorage.removeItem("demoConfirmation")

    router.push("/demo/start")
  }

  if (!data) {
    return null
  }

  const insured = sessionStorage.getItem("demoInsured") === "true"

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
          <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Payment Sent ✅</h1>
        <div className="mt-4 mb-2">
          {insured ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full border border-blue-300 dark:border-blue-700">
              <Shield className="h-5 w-5" />
              <span className="font-semibold">Insured by TrustSend</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full border border-gray-300 dark:border-gray-700">
              <span className="font-semibold">No protection chosen</span>
            </div>
          )}
        </div>
        <p className="text-muted-foreground">Your demo payment has been processed</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
            <CardDescription>Confirmation ID: {data.confirmation.confirmationId}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Recipient:</span>
                <span className="font-medium">{data.recipient.name}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Amount:</span>
                <span className="font-medium">${data.transaction.amount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Platform:</span>
                <span className="font-medium capitalize">{data.recipient.platform}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Transaction ID:</span>
                <span className="font-medium text-sm">{data.risk.txId}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {data.confirmation.insured && (
          <Card className="border-primary/50 bg-blue-50 dark:bg-blue-950/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <div>
                  <CardTitle>Protected by TrustSend</CardTitle>
                  <CardDescription className="mt-1">Your payment is covered by insurance</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">
                If you experience fraud or nondelivery, you can file a claim for reimbursement up to $
                {data.risk.coverage.limit.toLocaleString()}.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span>Claim reference will be auto-generated if needed</span>
              </div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Risk Assessment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Risk Level:</span>
              <RiskBadge band={data.riskBand} score={data.risk.riskFactor} />
            </div>
            <div className="text-sm text-muted-foreground">
              {data.risk.reasons.length} risk factor{data.risk.reasons.length !== 1 ? "s" : ""} detected in this
              transaction
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={handleNewDemo} variant="outline" className="flex-1 bg-transparent" size="lg">
            <RotateCcw className="mr-2 h-5 w-5" />
            Run Another Demo
          </Button>
          <Button asChild variant="outline" className="flex-1" size="lg">
            <Link href="/demo/risk">View Risk Report</Link>
          </Button>
        </div>

        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground mb-2">Want to learn more about TrustSend?</p>
          <div className="flex justify-center gap-4">
            <Button variant="link" asChild>
              <Link href="/about">About Us</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/pricing">Pricing</Link>
            </Button>
            <Button variant="link" asChild>
              <Link href="/#waitlist">Join Waitlist</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
