"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export function Navbar() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const user = localStorage.getItem("user")
    setIsLoggedIn(!!user)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CV</span>
          </div>
          <span className="font-bold text-lg hidden sm:inline">CryptoVault</span>
        </Link>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              
              <button
                onClick={() => {
                  localStorage.removeItem("user")
                  setIsLoggedIn(false)
                  router.push("/")
                }}
                className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="px-4 py-2 text-foreground hover:text-primary transition-colors">
                Login
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
