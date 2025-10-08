import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Zap, CheckCircle, ArrowRight } from "lucide-react"

export default function DemoLanding() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">TrustSend Demo</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Experience our AI-powered risk assessment and insurance protection for P2P payments
        </p>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
          <Link href="/demo/start">
            Start Mock Transfer <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardHeader>
            <Shield className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Real-Time Risk Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              See how our AI evaluates transactions based on recipient verification, amount, keywords, and reputation
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Zap className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Dynamic Pricing</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Insurance premiums adjust automatically based on risk level - from 0.8% base rate with risk multipliers
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CheckCircle className="h-10 w-10 text-primary mb-2" />
            <CardTitle>Complete Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Walk through the entire process from recipient entry to payment confirmation with optional insurance
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-blue-50 dark:bg-blue-950/30 border-primary/20">
        <CardHeader>
          <CardTitle>What You'll Experience</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Enter recipient details and payment information</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Get instant risk assessment with detailed breakdown</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Choose to add TrustSend insurance protection</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <span>Review terms and complete mock payment</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <p>This is a demonstration prototype. No real payments will be processed.</p>
      </div>
    </div>
  )
}
