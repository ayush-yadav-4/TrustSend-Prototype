"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle, ArrowLeft, ArrowRight, Search } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function RecipientPage() {
  const router = useRouter()
  const { user, status } = useAuth()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [recipientHandle, setRecipientHandle] = useState("")
  const [recipientEmail, setRecipientEmail] = useState("")
  const [recipientPhone, setRecipientPhone] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [suggestions] = useState([
    { handle: "ethan0", risk: "HIGH", desc: "Watchlist match" },
    { handle: "blake2", risk: "MEDIUM", desc: "VPN detected" },
    { handle: "olivia57", risk: "LOW", desc: "Verified user" },
    { handle: "casey4", risk: "HIGH", desc: "Romance scam" },
    { handle: "isabella149", risk: "MEDIUM", desc: "Unverified" }
  ])

  useEffect(() => setMounted(true), [])
  
  useEffect(() => {
    if (!mounted) return
    if (status === "loading") return
    if (!user) {
      router.replace("/auth/signin?callbackUrl=/demo")
    }
  }, [mounted, status, user, router])

  const handleContinue = async () => {
    setError("")
    if (!recipientHandle && !recipientEmail && !recipientPhone) {
      setError("Please enter at least one recipient identifier")
      return
    }
    
    setLoading(true)
    
    const transactionData = {
      recipientHandle: recipientHandle.trim(),
      recipientEmail: recipientEmail.trim(),
      recipientPhone: recipientPhone.trim(),
    }
    
    sessionStorage.setItem("transactionData", JSON.stringify(transactionData))
    setLoading(false)
    router.push("/demo/details")
  }

  const selectSuggestion = (handle: string) => {
    setRecipientHandle(handle)
    setError("")
  }

  if (!mounted || status === "loading") {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        theme === "dark" ? "bg-slate-900" : "bg-slate-50"
      }`}>
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className={`min-h-screen p-6 ${theme === "dark" ? "bg-slate-900" : "bg-slate-50"}`}>
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-medium ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Step 1 of 4
            </span>
            <span className="text-sm text-slate-400">Recipient</span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full w-1/4 bg-blue-500 rounded-full" />
          </div>
        </div>

        {/* Header */}
        <div className="mb-6">
          <h1 className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            Add Recipient
          </h1>
          <p className={`text-sm mt-1 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Enter the recipient's information to check for fraud risk
          </p>
        </div>

        {/* Main Form */}
        <Card className={`p-6 mb-6 ${
          theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
        }`}>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div>
              <Label htmlFor="handle" className={`text-sm font-medium ${
                theme === "dark" ? "text-slate-200" : "text-slate-700"
              }`}>
                Recipient Handle <span className="text-slate-400">(Recommended)</span>
              </Label>
              <div className="relative mt-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="handle"
                  placeholder="e.g., ethan0, blake2, olivia57"
                  value={recipientHandle}
                  onChange={(e) => setRecipientHandle(e.target.value)}
                  className={`pl-10 ${theme === "dark" ? "bg-slate-700 border-slate-600" : "bg-white border-slate-300"}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className={`text-sm font-medium ${
                  theme === "dark" ? "text-slate-200" : "text-slate-700"
                }`}>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="recipient@example.com"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className={`mt-1 ${theme === "dark" ? "bg-slate-700 border-slate-600" : "bg-white border-slate-300"}`}
                />
              </div>

              <div>
                <Label htmlFor="phone" className={`text-sm font-medium ${
                  theme === "dark" ? "text-slate-200" : "text-slate-700"
                }`}>
                  Phone
                </Label>
                <Input
                  id="phone"
                  placeholder="+15551000"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  className={`mt-1 ${theme === "dark" ? "bg-slate-700 border-slate-600" : "bg-white border-slate-300"}`}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Suggestions */}
        <Card className={`p-4 mb-6 ${
          theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-blue-50 border-blue-100"
        }`}>
          <p className={`text-sm font-medium mb-3 ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
            Quick Test Recipients:
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s.handle}
                onClick={() => selectSuggestion(s.handle)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  recipientHandle === s.handle
                    ? "bg-blue-500 text-white"
                    : theme === "dark"
                      ? "bg-slate-700 text-slate-300 hover:bg-slate-600"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                @{s.handle}
                <span className={`ml-1 ${
                  s.risk === "HIGH" ? "text-red-400" : s.risk === "MEDIUM" ? "text-yellow-400" : "text-green-400"
                }`}>
                  • {s.risk}
                </span>
              </button>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => router.push("/demo")}
            className={theme === "dark" ? "border-slate-600" : ""}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button 
            onClick={handleContinue} 
            disabled={loading || (!recipientHandle && !recipientEmail && !recipientPhone)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {loading ? "Loading..." : "Continue"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
