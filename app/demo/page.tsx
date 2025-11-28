"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, ArrowRight, CheckCircle, AlertTriangle, Zap } from "lucide-react"

export default function DemoPage() {
  const router = useRouter()
  const { user, status } = useAuth()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!mounted) return
    if (status === "loading") return
    if (!user) {
      router.replace("/auth/signin?callbackUrl=/demo")
    }
  }, [mounted, status, user, router])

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

  const startDemo = () => {
    sessionStorage.removeItem("transactionData")
    sessionStorage.removeItem("riskData")
    sessionStorage.removeItem("txId")
    sessionStorage.removeItem("wantInsurance")
    router.push("/demo/recipient")
  }

  return (
    <div className={`min-h-screen p-6 ${theme === "dark" ? "bg-slate-900" : "bg-slate-50"}`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className={`inline-flex items-center justify-center h-16 w-16 rounded-full mb-4 ${
            theme === "dark" ? "bg-blue-500/20" : "bg-blue-100"
          }`}>
            <Shield className={`h-8 w-8 ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`} />
          </div>
          <h1 className={`text-3xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            Welcome to TrustSend Demo
          </h1>
          <p className={`text-lg ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
            Experience real-time fraud detection for P2P payments
          </p>
          <p className={`text-sm mt-2 ${theme === "dark" ? "text-slate-500" : "text-slate-500"}`}>
            Logged in as: <span className="font-medium">{user.name}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card className={`p-6 ${
            theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white"
          }`}>
            <CheckCircle className="h-8 w-8 text-green-500 mb-3" />
            <h3 className={`font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Risk Scoring
            </h3>
            <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
              Real-time analysis of recipient risk factors and transaction patterns
            </p>
          </Card>

          <Card className={`p-6 ${
            theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white"
          }`}>
            <AlertTriangle className="h-8 w-8 text-yellow-500 mb-3" />
            <h3 className={`font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Fraud Warnings
            </h3>
            <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
              Get alerts for suspicious activity before sending money
            </p>
          </Card>

          <Card className={`p-6 ${
            theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white"
          }`}>
            <Zap className="h-8 w-8 text-blue-500 mb-3" />
            <h3 className={`font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              Instant Protection
            </h3>
            <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
              Optional insurance coverage for high-risk transactions
            </p>
          </Card>
        </div>

        {/* Test Scenarios */}
        <Card className={`p-6 mb-8 ${
          theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white"
        }`}>
          <h3 className={`font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
            Test Recipients (Try These!)
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className={`p-3 rounded-lg ${theme === "dark" ? "bg-red-500/10" : "bg-red-50"}`}>
              <p className="font-medium text-red-500">High Risk</p>
              <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                @ethan0, @casey4
              </p>
            </div>
            <div className={`p-3 rounded-lg ${theme === "dark" ? "bg-yellow-500/10" : "bg-yellow-50"}`}>
              <p className="font-medium text-yellow-500">Medium Risk</p>
              <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                @blake2, @isabella149
              </p>
            </div>
            <div className={`p-3 rounded-lg ${theme === "dark" ? "bg-green-500/10" : "bg-green-50"}`}>
              <p className="font-medium text-green-500">Low Risk</p>
              <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-600"}`}>
                @olivia57
              </p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Button 
            onClick={startDemo}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700"
          >
            Start Demo
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
