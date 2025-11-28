"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, DollarSign, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const PLATFORMS = [
  { value: "CashApp", label: "Cash App" },
  { value: "Zelle", label: "Zelle" },
  { value: "PayPal", label: "PayPal" },
  { value: "Venmo", label: "Venmo" },
  { value: "Other", label: "Other" },
]

const TX_TYPES = [
  { value: "friends", label: "Friends & Family" },
  { value: "goods", label: "Goods & Services" },
]

export default function DetailsPage() {
  const router = useRouter()
  const { user, status } = useAuth()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [amount, setAmount] = useState("")
  const [platform, setPlatform] = useState("")
  const [txType, setTxType] = useState("")
  const [note, setNote] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => setMounted(true), [])
  
  useEffect(() => {
    if (!mounted) return
    if (status === "loading") return
    if (!user) {
      router.replace("/auth/signin?callbackUrl=/demo")
      return
    }

    const transactionData = sessionStorage.getItem("transactionData")
    if (!transactionData) {
      router.replace("/demo/recipient")
      return
    }

    const parsed = JSON.parse(transactionData)
    if (parsed.amount) setAmount(String(parsed.amount))
    if (parsed.platform) setPlatform(parsed.platform)
    if (parsed.txType) setTxType(parsed.txType)
    if (parsed.note) setNote(parsed.note)
  }, [mounted, status, user, router])

  const handleAnalyze = async () => {
    setError("")
    
    if (!amount || parseFloat(amount) <= 0) {
      setError("Please enter a valid amount")
      return
    }
    if (!platform) {
      setError("Please select a payment platform")
      return
    }
    if (!txType) {
      setError("Please select a transaction type")
      return
    }
    
    setLoading(true)
    
    const existing = JSON.parse(sessionStorage.getItem("transactionData") || "{}")
    const updated = {
      ...existing,
      amount: parseFloat(amount),
      platform,
      txType,
      note: note.trim(),
    }
    
    sessionStorage.setItem("transactionData", JSON.stringify(updated))
    setLoading(false)
    router.push("/demo/analyzing")
  }

  const riskyKeywords = ["deposit", "tickets", "crypto", "gift card", "urgent", "wire", "refund", "puppy", "whatsapp"]
  const noteContainsRisky = riskyKeywords.some(k => note.toLowerCase().includes(k))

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
              Step 2 of 4
            </span>
            <span className="text-sm text-slate-400">Payment Details</span>
          </div>
          <div className={`h-2 rounded-full overflow-hidden ${theme === "dark" ? "bg-slate-700" : "bg-slate-200"}`}>
            <div className="h-full w-2/4 bg-blue-500 rounded-full" />
          </div>
        </div>

        {/* Header */}
        <div className="mb-6">
          <h1 className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            Payment Details
          </h1>
          <p className={`text-sm mt-1 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Enter transaction information for risk analysis
          </p>
        </div>

        {/* Form Card */}
        <Card className={`p-6 mb-6 ${
          theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
        }`}>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-5">
            {/* Amount */}
            <div>
              <Label htmlFor="amount" className={`text-sm font-medium ${
                theme === "dark" ? "text-slate-200" : "text-slate-700"
              }`}>
                Amount (USD) *
              </Label>
              <div className="relative mt-1">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  step="0.01"
                  min="0"
                  className={`pl-10 text-lg ${
                    theme === "dark" 
                      ? "bg-slate-700 border-slate-600 text-white" 
                      : "bg-white border-slate-300"
                  }`}
                />
              </div>
            </div>

            {/* Platform & Type */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className={`text-sm font-medium ${
                  theme === "dark" ? "text-slate-200" : "text-slate-700"
                }`}>
                  Platform *
                </Label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className={`mt-1 ${
                    theme === "dark" 
                      ? "bg-slate-700 border-slate-600 text-white" 
                      : "bg-white border-slate-300"
                  }`}>
                    <SelectValue placeholder="Select platform" />
                  </SelectTrigger>
                  <SelectContent className={theme === "dark" ? "bg-slate-800 border-slate-700" : ""}>
                    {PLATFORMS.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className={`text-sm font-medium ${
                  theme === "dark" ? "text-slate-200" : "text-slate-700"
                }`}>
                  Transaction Type *
                </Label>
                <Select value={txType} onValueChange={setTxType}>
                  <SelectTrigger className={`mt-1 ${
                    theme === "dark" 
                      ? "bg-slate-700 border-slate-600 text-white" 
                      : "bg-white border-slate-300"
                  }`}>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className={theme === "dark" ? "bg-slate-800 border-slate-700" : ""}>
                    {TX_TYPES.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Note */}
            <div>
              <Label htmlFor="note" className={`text-sm font-medium ${
                theme === "dark" ? "text-slate-200" : "text-slate-700"
              }`}>
                Payment Note (Optional)
              </Label>
              <Textarea
                id="note"
                placeholder="e.g., rent, lunch, deposit for tickets..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className={`mt-1 ${
                  theme === "dark" 
                    ? "bg-slate-700 border-slate-600 text-white" 
                    : "bg-white border-slate-300"
                }`}
              />
              {noteContainsRisky && (
                <p className="text-xs text-yellow-500 mt-1 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  Note contains keywords that may increase risk score
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => router.push("/demo/recipient")}
            className={theme === "dark" ? "border-slate-600 text-slate-300 hover:bg-slate-800" : ""}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button 
            onClick={handleAnalyze}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {loading ? "Processing..." : "Analyze Risk"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
