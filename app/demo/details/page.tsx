"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function DemoDetails() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    amount: "",
    type: "friends",
    note: "",
    isRepeat: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Get stored data
      const userProfile = JSON.parse(sessionStorage.getItem("demoUserProfile") || "{}")
      const recipient = JSON.parse(sessionStorage.getItem("demoRecipient") || "{}")

      // Call risk evaluation API
      const response = await fetch("/api/risk/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user: {
            id: userProfile.id,
            largestTypical: userProfile.largestTypical,
          },
          recipient: {
            handle: recipient.handle,
            email: recipient.email,
            phone: recipient.phone,
            accountAgeDays: recipient.accountAgeDays,
            verified: recipient.verified,
          },
          transaction: {
            amount: Number.parseFloat(formData.amount),
            type: formData.type,
            note: formData.note,
            isRepeatWithin24h: formData.isRepeat,
            platform: recipient.platform,
          },
        }),
      })

      if (!response.ok) {
        throw new Error("Risk evaluation failed")
      }

      const riskResult = await response.json()

      // Store transaction and risk data
      sessionStorage.setItem(
        "demoTransaction",
        JSON.stringify({
          amount: Number.parseFloat(formData.amount),
          type: formData.type,
          note: formData.note,
          isRepeat: formData.isRepeat,
        }),
      )
      sessionStorage.setItem("demoRiskResult", JSON.stringify(riskResult))

      router.push("/demo/risk")
    } catch (error) {
      console.error("[v0] Risk evaluation error:", error)
      toast({
        title: "Error",
        description: "Failed to evaluate risk. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2">Payment Details</h1>
        <p className="text-muted-foreground">Enter the amount and purpose of this payment</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transaction Information</CardTitle>
          <CardDescription>These details help us assess the risk level</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (USD)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  className="pl-7"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Transaction Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="friends">Friends & Family</SelectItem>
                  <SelectItem value="goods">Goods & Services</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Payment Note</Label>
              <Textarea
                id="note"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                placeholder="What's this payment for?"
                rows={3}
              />
              <p className="text-sm text-muted-foreground">
                Try keywords like "tickets", "deposit", "urgent", or include contact info to see how they affect risk
              </p>
            </div>

            <div className="flex items-center justify-between space-x-2 p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="isRepeat">Repeat Payment</Label>
                <p className="text-sm text-muted-foreground">Have you paid this recipient in the last 24 hours?</p>
              </div>
              <Switch
                id="isRepeat"
                checked={formData.isRepeat}
                onCheckedChange={(checked) => setFormData({ ...formData, isRepeat: checked })}
              />
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Risk...
                </>
              ) : (
                <>
                  Run Risk Check
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
