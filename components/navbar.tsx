"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { Moon, Sun, LogOut, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const { user, status, logout } = useAuth()

  return (
    <header className={`sticky top-0 z-50 border-b ${
      theme === "dark" 
        ? "bg-slate-900/95 border-slate-800 backdrop-blur" 
        : "bg-white/95 border-slate-200 backdrop-blur"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/TrustSend-icon-nobg.png"
              alt="TrustSend"
              width={32}
              height={32}
            />
            <span className={`font-bold text-xl ${
              theme === "dark" ? "text-white" : "text-slate-900"
            }`}>
              TrustSend
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/about" 
              className={`text-sm ${
                theme === "dark" ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              About
            </Link>
            <Link 
              href="/pricing" 
              className={`text-sm ${
                theme === "dark" ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pricing
            </Link>
            <Link 
              href="/blogs" 
              className={`text-sm ${
                theme === "dark" ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Blog
            </Link>
            <Link 
              href="/demo" 
              className={`text-sm ${
                theme === "dark" ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Demo
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={theme === "dark" ? "text-slate-300 hover:text-white" : ""}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Auth Buttons */}
            {status === "loading" ? (
              <div className="w-20 h-9 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">{user.name || user.username}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={
                  theme === "dark" ? "bg-slate-800 border-slate-700" : ""
                }>
                  <DropdownMenuItem className="flex flex-col items-start">
                    <span className="font-medium">{user.name || user.username}</span>
                    <span className="text-xs text-slate-400">{user.email}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/demo">Demo</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-red-500">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
                <Button asChild className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
