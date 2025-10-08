import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import "./theme.css"
import "./globals.css"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TrustSend",
  description: "Protect yourself from scams and fraud with AI-powered insurance.",
  generator: "Leo",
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session: import("next-auth").Session | null = await getServerSession(authOptions)

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Navbar session={session} />
          <main className="min-h-screen">{children}</main>
          <footer className="bg-primary text-white dark:text-black py-8">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-lg font-bold mb-4">TrustSend</h3>
                  <p className="text-sm">Secure your P2P payments with AI-powered insurance.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="/" className="text-sm hover:underline">
                        Home
                      </a>
                    </li>
                    <li>
                      <a href="/about" className="text-sm hover:underline">
                        About Us
                      </a>
                    </li>
                    <li>
                      <a href="/pricing" className="text-sm hover:underline">
                        Pricing
                      </a>
                    </li>
                    <li>
                      <a href="/blogs" className="text-sm hover:underline">
                        Blogs
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-4">For Businesses</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="/p2p-platform" className="text-sm hover:underline">
                        P2P Platform
                      </a>
                    </li>
                    <li>
                      <a href="/partnership" className="text-sm hover:underline">
                        Partnership
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-4">Contact</h3>
                  <p className="text-sm">Email: info@trustsend.com</p>
                  <p className="text-sm">Phone: (123) 456-7890</p>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-blue-700 text-center">
                <p className="text-sm">© {new Date().getFullYear()} TrustSend. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
