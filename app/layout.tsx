import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Providers from "@/components/providers"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import "./theme.css"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TrustSend - P2P Payment Protection",
  description: "Protect yourself from scams and fraud with AI-powered insurance for P2P payments.",
  generator: "TrustSend",
  icons: {
    icon: [
      { url: "/TrustSend-icon-nobg.png" },
      { url: "/TrustSend-icon-nobg.png", sizes: "32x32", type: "image/png" },
      { url: "/TrustSend-icon-nobg.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/TrustSend-icon.png" }],
    shortcut: ["/TrustSend-icon.png"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
