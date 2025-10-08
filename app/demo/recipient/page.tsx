"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ArrowRight, ArrowLeft, Info } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function DemoRecipient() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    handle: "",
    phone: "",
    email: "",
    platform: "venmo",
    accountAge: "30",
    verified: true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Store recipient data
    sessionStorage.setItem(
      "demoRecipient",
      JSON.stringify({
        name: formData.name,
        handle: formData.handle,
        phone: formData.phone,
        email: formData.email,
        platform: formData.platform,
        accountAgeDays: Number.parseInt(formData.accountAge),
        verified: formData.verified,
      }),
    )

    router.push("/demo/details")
  }

  const showWarning = Number.parseInt(formData.accountAge) < 30 || !formData.verified

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2">Add Recipient</h1>
        <p className="text-muted-foreground">Enter the details of who you're sending money to</p>
      </div>

      {showWarning && (
        <Alert className="mb-6 border-amber-500 bg-amber-50 dark:bg-amber-950/30">
          <Info className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          <AlertDescription className="text-amber-800 dark:text-amber-300">
            New or unverified recipients may increase the risk score
          </AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Recipient Information</CardTitle>
          <CardDescription>All fields are required for the demo</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Recipient Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Alex Johnson"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="handle">Handle / Username</Label>
              <Input
                id="handle"
                value={formData.handle}
                onChange={(e) => setFormData({ ...formData, handle: e.target.value })}
                placeholder="@alexj or $alexj"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1-555-0123"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="platform">Platform</Label>
              <Select
                value={formData.platform}
                onValueChange={(value) => setFormData({ ...formData, platform: value })}
              >
                <SelectTrigger id="platform">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="venmo">Venmo</SelectItem>
                  <SelectItem value="cashapp">Cash App</SelectItem>
                  <SelectItem value="zelle">Zelle</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountAge">Account Age (Demo)</Label>
              <Select
                value={formData.accountAge}
                onValueChange={(value) => setFormData({ ...formData, accountAge: value })}
              >
                <SelectTrigger id="accountAge">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3">Less than 7 days</SelectItem>
                  <SelectItem value="15">7-30 days</SelectItem>
                  <SelectItem value="30">30+ days</SelectItem>
                  <SelectItem value="90">90+ days</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">Newer accounts are considered higher risk</p>
            </div>

            <div className="flex items-center justify-between space-x-2 p-4 border rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="verified">Verified Account</Label>
                <p className="text-sm text-muted-foreground">Email and phone verified on platform</p>
              </div>
              <Switch
                id="verified"
                checked={formData.verified}
                onCheckedChange={(checked) => setFormData({ ...formData, verified: checked })}
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              Continue to Payment Details
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
