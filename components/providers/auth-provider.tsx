"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  username: string
  email: string
  name: string
}

interface AuthContextType {
  user: User | null
  status: "loading" | "authenticated" | "unauthenticated"
  login: (identifier: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  refresh: () => Promise<void>
}

interface SignupData {
  username: string
  email: string
  password: string
  name?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<"loading" | "authenticated" | "unauthenticated">("loading")
  const router = useRouter()

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session")
      const data = await res.json()
      
      if (data.user) {
        setUser(data.user)
        setStatus("authenticated")
      } else {
        setUser(null)
        setStatus("unauthenticated")
      }
    } catch (error) {
      console.error("[Auth] Session fetch error:", error)
      setUser(null)
      setStatus("unauthenticated")
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const login = async (identifier: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      })
      
      const data = await res.json()
      
      if (data.success && data.user) {
        setUser(data.user)
        setStatus("authenticated")
        return { success: true }
      }
      
      return { success: false, error: data.error || "Login failed" }
    } catch (error) {
      console.error("[Auth] Login error:", error)
      return { success: false, error: "Login failed" }
    }
  }

  const signup = async (signupData: SignupData) => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      })
      
      const data = await res.json()
      
      if (data.success) {
        // Auto-refresh session after signup
        await refresh()
        return { success: true }
      }
      
      return { success: false, error: data.error || "Signup failed" }
    } catch (error) {
      console.error("[Auth] Signup error:", error)
      return { success: false, error: "Signup failed" }
    }
  }

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      setUser(null)
      setStatus("unauthenticated")
      router.push("/")
    } catch (error) {
      console.error("[Auth] Logout error:", error)
    }
  }

  return (
    <AuthContext.Provider value={{ user, status, login, signup, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}