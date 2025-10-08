"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, ArrowLeft, Shield, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function DemoReview() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    const userProfile = sessionStorage.getItem("demoUserProfile")
    const recipient = sessionStorage.getItem("demoRecipient")
    const transaction = sessionStorage.getItem("demoTransaction")
    const riskResult = sessionStorage.getItem("demoRiskResult")
    const insured = sessionStorage.getItem("demoInsured") === "true"

    if (!userProfile || !recipient || !transaction || !riskResult) {
      router.push("/demo/start")
      return
    }

    setData({
      user: JSON.parse(userProfile),
      recipient: JSON.parse(recipient),
      transaction: JSON.parse(transaction),
      risk: JSON.parse(riskResult),
      insured,
    })
  }, [router])

  const handleSend = async () => {
    if (!data) return

    setLoading(true)

    try {
      const response = await fetch("/api/payment/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          txId: data.risk.txId,
          insured: data.insured,
        }),
      })

      if (!response.ok) {
        throw new Error("Payment failed")
      }

      const result = await response.json()

      // Store confirmation data
      sessionStorage.setItem("demoConfirmation", JSON.stringify(result))

      router.push(`/demo/sent?status=${result.status}&risk=${data.risk.band}`)
    } catch (error) {
      console.error("[v0] Payment send error:", error)
      toast({
        title: "Error",
        description: "Failed to process payment",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!data) {
    return null
  }

  const platformFee = 0 // Demo: no platform fee
  const insurancePremium = data.insured ? data.risk.premium.final : 0
  const total = data.transaction.amount + platformFee + insurancePremium

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2">Review & Send</h1>
        <p className="text-muted-foreground">Confirm your payment details before sending</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Payment Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">To:</span>
                <span className="font-medium">{data.recipient.name}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Handle:</span>
                <span className="font-medium">{data.recipient.handle}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Platform:</span>
                <span className="font-medium capitalize">{data.recipient.platform}</span>
              </div>
              {data.transaction.note && (
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Note:</span>
                  <span className="font-medium text-right max-w-xs">{data.transaction.note}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Payment Amount</span>
              <span className="font-medium">${data.transaction.amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Platform Fee</span>
              <span className="font-medium">${platformFee.toFixed(2)}</span>
            </div>
            {data.insured && (
              <div className="flex justify-between py-2 text-primary">
                <span className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  TrustSend Insurance
                </span>
                <span className="font-medium">${insurancePremium.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between py-3 border-t text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {data.insured && (
          <Card className="border-primary/50 bg-blue-50 dark:bg-blue-950/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <CardTitle className="text-base">Protected by TrustSend</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                This payment is covered up to ${data.risk.coverage.limit.toLocaleString()} for eligible fraud and scam
                claims.
              </p>
            </CardContent>
          </Card>
        )}

        <Button onClick={handleSend} disabled={loading} className="w-full" size="lg">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Processing Payment...
            </>
          ) : (
            <>
              Send Payment
              <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground">This is a demo. No real payment will be processed.</p>
      </div>
    </div>
  )
}
