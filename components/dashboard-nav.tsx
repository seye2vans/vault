"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

interface DashboardNavProps {
  user?: {
    email: string
    username: string
  }
}

export function DashboardNav({ user }: DashboardNavProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Deposit", href: "/dashboard/deposit" },
    { name: "Transfer", href: "/dashboard/transfer" },
    { name: "Withdraw", href: "/dashboard/withdraw" },
    { name: "Profile", href: "/dashboard/profile" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CV</span>
            </div>
            <span className="font-bold text-lg hidden sm:inline">CryptoVault</span>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            {user && <p className="text-muted-foreground text-sm">{user.email}</p>}
            <button
              onClick={() => {
                localStorage.removeItem("user")
                router.push("/")
              }}
              className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all text-sm"
            >
              Logout
            </button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden space-y-2 pb-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-4 py-2 rounded-lg transition-all ${
                  pathname === item.href ? "bg-primary/20 text-primary border border-primary/50" : "hover:bg-card"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}

        <div className="hidden md:flex gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 py-2 rounded-lg transition-all text-sm ${
                pathname === item.href
                  ? "bg-primary/20 text-primary border border-primary/50"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
