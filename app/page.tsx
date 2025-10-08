import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Shield, Zap, Lock } from "lucide-react"
import CountdownTimer from "@/components/countdown-timer"
import NewsletterSignup from "@/components/newsletter-signup"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-7/12 mb-10 md:mb-0">
              <h1 className="text-7xl md:text-8xl font-extrabold text-gray-900 dark:text-white mb-4">
                TrustSend
              </h1>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Secure Your P2P Payments 
              </h1>

              <p className="text-xl text-gray-700 dark:text-gray-300 mb-6 max-w-2xl">
                Protect yourself from scams and fraud with AI-powered insurance.
              </p>
              <div className="mb-8">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  <strong>Problem:</strong> P2P payments are convenient but risky. In 2022, fraud losses reached $1.7
                  billion, with 8% of transactions being scams.
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Solution:</strong> TrustSend insures every payment, using real-time AI to detect scams and
                  cover losses up to $176, backed by Chubb and Lemonade.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="#waitlist">Join the Waitlist</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-400 rounded-lg blur opacity-25"></div>
                <div className="relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl">
                  <img
                    src="/image-cropped.svg?height=300&width=300"
                    alt="Secure P2P Payments"
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="mt-6">
                    <h3 className="text-xl font-bold text-center mb-4">Launching in</h3>
                    <CountdownTimer targetDate="2026-03-31T00:00:00" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How TrustSend Protects You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardHeader className="pb-2">
                <Shield className="h-12 w-12 text-primary mb-2" />
                <CardTitle>AI-Powered Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our advanced AI analyzes transactions in real-time to detect potential scams before they happen.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <Lock className="h-12 w-12 text-primary mb-2" />
                <CardTitle>Insurance Coverage</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Get coverage up to $176 for every insured transaction, backed by leading insurance providers.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <Zap className="h-12 w-12 text-primary mb-2" />
                <CardTitle>Instant Protection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Protection is applied instantly with no delay to your transactions, keeping your money safe.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CheckCircle className="h-12 w-12 text-primary mb-2" />
                <CardTitle>Easy Claims Process</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  If fraud occurs, our streamlined claims process gets your money back quickly and efficiently.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 bg-blue-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Backed by Industry Leaders</h2>
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md">
              <img src="/placeholder.svg?height=60&width=120" alt="Chubb" className="h-12 mx-auto" />
            </div>
            <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-md">
              <img src="/placeholder.svg?height=60&width=120" alt="Lemonade" className="h-12 mx-auto" />
            </div>
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300">10,000+ users already signed up for early access</p>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-md">
          <h2 className="text-3xl font-bold text-center mb-4">Join the Waitlist</h2>
          <p className="text-center text-gray-700 dark:text-gray-300 mb-8">
            Be the first to know when TrustSend launches. Get early access and exclusive offers.
          </p>
          <NewsletterSignup />
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
            Your data is safe with us, per GDPR/CCPA standards.
          </p>
        </div>
      </section>
    </div>
  )
}
