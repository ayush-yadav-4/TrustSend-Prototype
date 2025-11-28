"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"

export default function Footer() {
  const { theme } = useTheme()

  return (
    <footer className={`border-t ${
      theme === "dark" 
        ? "border-slate-800 bg-slate-900" 
        : "border-slate-200 bg-slate-50"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/TrustSend-icon-nobg.png"
              alt="TrustSend"
              width={24}
              height={24}
            />
            <span className={`text-sm ${
              theme === "dark" ? "text-slate-400" : "text-slate-600"
            }`}>
              © {new Date().getFullYear()} TrustSend. All rights reserved.
            </span>
          </div>
          <div className="flex gap-6">
            <Link 
              href="/about"
              className={`text-sm ${
                theme === "dark" 
                  ? "text-slate-400 hover:text-white" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              About
            </Link>
            <Link 
              href="/pricing"
              className={`text-sm ${
                theme === "dark" 
                  ? "text-slate-400 hover:text-white" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pricing
            </Link>
            <Link 
              href="/blogs"
              className={`text-sm ${
                theme === "dark" 
                  ? "text-slate-400 hover:text-white" 
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}