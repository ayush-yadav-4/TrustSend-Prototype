"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function DemoStart() {
  const router = useRouter()

  const handleStart = () => {
    // Clear any previous demo data
    sessionStorage.removeItem("demoUserProfile")
    sessionStorage.removeItem("demoRecipient")
    sessionStorage.removeItem("demoTransaction")
    sessionStorage.removeItem("demoRiskResult")
    sessionStorage.removeItem("demoInsured")
    sessionStorage.removeItem("demoConfirmation")
    sessionStorage.removeItem("demoScenario")

    // Set a default demo user profile (not used for risk calculation, just for display)
    sessionStorage.setItem(
      "demoUserProfile",
      JSON.stringify({
        id: "demo_user",
        name: "Demo User",
      }),
    )

    router.push("/demo/recipient")
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Try a Protected Payment</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Simulate sending money with optional insurance.
        </p>
        <Button onClick={handleStart} size="lg" className="bg-primary hover:bg-primary/90">
          Start Demo
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
