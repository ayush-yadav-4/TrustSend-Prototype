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
        {/* Recap Card */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Payment Recap</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Recipient:</span>
                <span className="font-medium text-right">
                  {data.recipient.name || data.recipient.handle || data.recipient.identifier}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-muted-foreground">Amount:</span>
                <span className="font-medium">${data.transaction.amount.toFixed(2)}</span>
              </div>
              {data.insured && (
                <div className="flex justify-between py-2 border-b text-primary">
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Protection Fee:
                  </span>
                  <span className="font-medium">${insurancePremium.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between py-3 border-t-2 text-xl font-bold">
                <span>Total to send:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              {data.insured && (
                <p className="text-sm text-muted-foreground pt-2">
                  Your payment will be protected under these terms.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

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
