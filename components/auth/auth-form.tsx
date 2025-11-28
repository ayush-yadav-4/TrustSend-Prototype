"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

interface AuthFormProps {
  mode: "signin" | "signup"
  callbackUrl?: string
}

export default function AuthForm({ mode, callbackUrl = "/demo" }: AuthFormProps) {
  const router = useRouter()
  const { theme } = useTheme()
  const { login, signup } = useAuth()
  
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  
  // Form fields
  const [identifier, setIdentifier] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      if (mode === "signin") {
        const result = await login(identifier, password)
        if (result.success) {
          router.push(callbackUrl)
        } else {
          setError(result.error || "Invalid credentials")
        }
      } else {
        const result = await signup({ username, email, password, name })
        if (result.success) {
          router.push(callbackUrl)
        } else {
          setError(result.error || "Signup failed")
        }
      }
    } catch (err) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  const isSignup = mode === "signup"

  return (
    <Card className={`w-full max-w-md p-8 ${
      theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"
    }`}>
      <div className="text-center mb-6">
        <h1 className={`text-2xl font-bold ${
          theme === "dark" ? "text-white" : "text-slate-900"
        }`}>
          {isSignup ? "Create Account" : "Welcome Back"}
        </h1>
        <p className={`text-sm mt-1 ${
          theme === "dark" ? "text-slate-400" : "text-slate-600"
        }`}>
          {isSignup 
            ? "Sign up to start protecting your payments" 
            : "Sign in to your account"}
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignup ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="name" className={theme === "dark" ? "text-slate-200" : ""}>
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={theme === "dark" ? "bg-slate-700 border-slate-600 text-white" : ""}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className={theme === "dark" ? "text-slate-200" : ""}>
                Username *
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className={theme === "dark" ? "bg-slate-700 border-slate-600 text-white" : ""}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className={theme === "dark" ? "text-slate-200" : ""}>
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={theme === "dark" ? "bg-slate-700 border-slate-600 text-white" : ""}
              />
            </div>
          </>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="identifier" className={theme === "dark" ? "text-slate-200" : ""}>
              Email or Username
            </Label>
            <Input
              id="identifier"
              type="text"
              placeholder="john@example.com or johndoe"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
              className={theme === "dark" ? "bg-slate-700 border-slate-600 text-white" : ""}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="password" className={theme === "dark" ? "text-slate-200" : ""}>
            Password *
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className={`pr-10 ${theme === "dark" ? "bg-slate-700 border-slate-600 text-white" : ""}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${
                theme === "dark" ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isSignup ? "Creating Account..." : "Signing In..."}
            </>
          ) : (
            isSignup ? "Create Account" : "Sign In"
          )}
        </Button>
      </form>

      <div className={`mt-6 text-center text-sm ${
        theme === "dark" ? "text-slate-400" : "text-slate-600"
      }`}>
        {isSignup ? (
          <>
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-blue-500 hover:text-blue-600 font-medium">
              Sign in
            </Link>
          </>
        ) : (
          <>
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-blue-500 hover:text-blue-600 font-medium">
              Sign up
            </Link>
          </>
        )}
      </div>
    </Card>
  )
}
