"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight } from "lucide-react"

export default function DemoStart() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    typicalVolume: "300",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Store user profile in sessionStorage for demo
    sessionStorage.setItem(
      "demoUserProfile",
      JSON.stringify({
        id: "demo_user_1",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        state: formData.state,
        largestTypical: Number.parseInt(formData.typicalVolume),
      }),
    )

    router.push("/demo/recipient")
  }

  const handleGuestContinue = () => {
    // Set default guest profile
    sessionStorage.setItem(
      "demoUserProfile",
      JSON.stringify({
        id: "guest_user",
        name: "Demo Guest",
        email: "guest@demo.com",
        phone: "+1-555-0100",
        city: "San Francisco",
        state: "CA",
        largestTypical: 300,
      }),
    )

    router.push("/demo/recipient")
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Get Started</h1>
        <p className="text-muted-foreground">Set up your demo profile to begin the mock transfer</p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Quick Demo</CardTitle>
          <CardDescription>Recommended for a fast walkthrough</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGuestContinue} className="w-full" size="lg">
            Continue as Guest
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Or create a custom profile</span>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>This helps us simulate realistic risk scenarios</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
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
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1-555-0100"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="San Francisco"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Input
                id="state"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="CA"
                maxLength={2}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="typicalVolume">Typical Largest Payment</Label>
              <Select
                value={formData.typicalVolume}
                onValueChange={(value) => setFormData({ ...formData, typicalVolume: value })}
              >
                <SelectTrigger id="typicalVolume">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="100">$100</SelectItem>
                  <SelectItem value="200">$200</SelectItem>
                  <SelectItem value="300">$300</SelectItem>
                  <SelectItem value="500">$500</SelectItem>
                  <SelectItem value="1000">$1,000</SelectItem>
                  <SelectItem value="2000">$2,000+</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">This helps us detect unusual payment amounts</p>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Continue
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
