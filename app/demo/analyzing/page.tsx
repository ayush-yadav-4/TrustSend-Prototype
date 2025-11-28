"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Card } from "@/components/ui/card"
import { Shield, Zap, Lock, Database } from "lucide-react"

export default function DemoAnalyzing() {
  const router = useRouter()
  const { user, status } = useAuth()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { icon: Database, label: "Fetching recipient data..." },
    { icon: Shield, label: "Analyzing risk factors..." },
    { icon: Zap, label: "Calculating insurance premium..." },
    { icon: Lock, label: "Generating secure transaction ID..." },
  ]

  useEffect(() => setMounted(true), [])
  
  useEffect(() => {
    if (!mounted) return
    if (status === "loading") return
    if (!user) {
      router.replace("/auth/signin?callbackUrl=/demo")
      return
    }
  }, [mounted, status, user, router])

  useEffect(() => {
    if (!mounted || !user) return

    // Step animation
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev))
    }, 600)

    const evaluate = async () => {
      try {
        const transactionData = sessionStorage.getItem("transactionData")
        if (!transactionData) {
          router.replace("/demo/recipient")
          return
        }

        const parsed = JSON.parse(transactionData)
        
        const response = await fetch("/api/risk/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            useScenario: true,
            recipientHandle: parsed.recipientHandle,
            recipientEmail: parsed.recipientEmail,
            recipientPhone: parsed.recipientPhone,
            amount: parsed.amount,
            note: parsed.note,
            platform: parsed.platform,
            txType: parsed.txType,
            userId: user.id,
          }),
        })

        if (!response.ok) {
          throw new Error("Risk evaluation failed")
        }
        
        const result = await response.json()
        
        if (!result.success) {
          throw new Error(result.error || "Risk evaluation failed")
        }

        // Store risk data
        sessionStorage.setItem("riskData", JSON.stringify(result.risk))
        sessionStorage.setItem("txId", result.risk.txId)

        // Ensure minimum display time for UX
        await new Promise(resolve => setTimeout(resolve, 800))
        
        router.push("/demo/risk")
      } catch (err) {
        console.error("[Analyzing] Error:", err)
        setError(err instanceof Error ? err.message : "Unknown error")
        setTimeout(() => router.push("/demo/recipient"), 3000)
      }
    }

    // Start evaluation after a brief delay
    const timeout = setTimeout(evaluate, 500)

    return () => {
      clearInterval(stepInterval)
      clearTimeout(timeout)
    }
  }, [mounted, user, router, steps.length])

  if (!mounted || status === "loading") {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        theme === "dark" ? "bg-slate-900" : "bg-slate-50"
      }`}>
        <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (!user) return null

  const CurrentIcon = steps[currentStep].icon

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 ${
      theme === "dark" ? "bg-slate-900" : "bg-slate-50"
    }`}>
      <Card className={`max-w-md w-full p-8 text-center ${
        theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
      }`}>
        {/* Animated Icon */}
        <div className="relative mx-auto w-20 h-20 mb-6">
          <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping" />
          <div className={`relative h-20 w-20 rounded-full flex items-center justify-center ${
            theme === "dark" ? "bg-blue-500/30" : "bg-blue-100"
          }`}>
            <CurrentIcon className={`h-10 w-10 ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`} />
          </div>
        </div>

        <h2 className={`text-xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
          {error ? "Error Occurred" : "Analyzing Transaction"}
        </h2>
        
        <p className={`text-sm mb-6 ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
          {error || steps[currentStep].label}
        </p>

        {/* Progress Steps */}
        {!error && (
          <div className="flex justify-center gap-2">
            {steps.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-8 rounded-full transition-colors duration-300 ${
                  idx <= currentStep
                    ? "bg-blue-500"
                    : theme === "dark" ? "bg-slate-700" : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        )}

        {error && (
          <p className="text-xs text-red-400 mt-4">
            Redirecting back to recipient page...
          </p>
        )}
      </Card>
    </div>
  )
}

