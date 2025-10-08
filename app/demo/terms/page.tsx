"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ArrowRight, ArrowLeft, FileText, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function DemoTerms() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const [terms, setTerms] = useState<any>(null)
  const [accepted, setAccepted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const txId = searchParams.get("txId")
    if (!txId) {
      router.push("/demo/start")
      return
    }

    // Fetch terms
    fetch(`/api/partner/terms?txId=${txId}`)
      .then((res) => res.json())
      .then((data) => setTerms(data))
      .catch((err) => {
        console.error("[v0] Failed to load terms:", err)
        toast({
          title: "Error",
          description: "Failed to load terms and conditions",
          variant: "destructive",
        })
      })
  }, [searchParams, router, toast])

  const handleAccept = async () => {
    if (!accepted) {
      toast({
        title: "Agreement Required",
        description: "Please check the box to accept the terms",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/partner/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          txId: terms.txId,
          accepted: true,
          userSig: "demo_signature",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to accept terms")
      }

      const result = await response.json()
      router.push(result.redirect)
    } catch (error) {
      console.error("[v0] Terms acceptance error:", error)
      toast({
        title: "Error",
        description: "Failed to process acceptance",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!terms) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold mb-2">Insurance Terms & Conditions</h1>
        <p className="text-muted-foreground">Please review and accept the terms to proceed</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <div>
              <CardTitle>{terms.title}</CardTitle>
              <CardDescription className="mt-1">Provided by {terms.insurer}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <h3 className="font-semibold">Coverage Summary</h3>
            <ul className="space-y-2">
              {terms.bullets.map((bullet: string, index: number) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-primary mt-1">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">Full terms and conditions document:</p>
            <Button variant="link" className="p-0 h-auto text-primary" asChild>
              <a href={terms.pdfUrl} target="_blank" rel="noopener noreferrer">
                Download PDF
              </a>
            </Button>
          </div>

          <div className="flex items-start space-x-3 p-4 border rounded-lg">
            <Checkbox id="accept" checked={accepted} onCheckedChange={(checked) => setAccepted(checked as boolean)} />
            <div className="space-y-1 leading-none">
              <Label htmlFor="accept" className="text-sm font-medium leading-relaxed cursor-pointer">
                I have read and agree to the terms and conditions
              </Label>
              <p className="text-sm text-muted-foreground">
                By checking this box, you acknowledge that you understand and accept the insurance terms
              </p>
            </div>
          </div>

          <Button onClick={handleAccept} disabled={!accepted || loading} className="w-full" size="lg">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Accept & Continue
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
