"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { useTheme } from "next-themes"
import AuthForm from "@/components/auth/auth-form"

function SignInContent() {
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/demo"
  const { theme } = useTheme()

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${
      theme === "dark" ? "bg-slate-900" : "bg-slate-50"
    }`}>
      <AuthForm mode="signin" callbackUrl={callbackUrl} />
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SignInContent />
    </Suspense>
  )
}
