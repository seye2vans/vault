"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { DashboardNav } from "@/components/dashboard-nav"
import { ArrowUpRight, ArrowDownLeft, Send } from "lucide-react"

interface User {
  email: string
  username: string
  balance: number
  portfolio: Record<string, number>
  transactions: any[]
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [totalValue, setTotalValue] = useState(0)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
        <DashboardNav />
        <div className="pt-20 md:pt-32 px-4 pb-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </main>
    )
  }

  if (!user) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
      <DashboardNav user={user} />

      <div className="pt-20 md:pt-32 px-4 pb-20">
        <div className="mx-auto max-w-6xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
              Welcome back, <span className="text-primary">{user.username}</span>
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Manage your crypto portfolio and track your investments
            </p>
          </div>

          {/* Balance Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="p-6 rounded-xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
              <p className="text-muted-foreground text-xs md:text-sm mb-2">Available Balance</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">${user.balance.toFixed(2)}</h2>
              <p className="text-xs text-muted-foreground">USD</p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card/50">
              <p className="text-muted-foreground text-xs md:text-sm mb-2">Portfolio Value</p>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">${totalValue.toFixed(2)}</h2>
              <p className="text-xs text-muted-foreground">Current Holdings</p>
            </div>

            <div className="p-6 rounded-xl border border-border bg-card/50">
              <p className="text-muted-foreground text-xs md:text-sm mb-2">Total Assets</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">{Object.keys(user.portfolio).length}</h2>
              <p className="text-xs text-muted-foreground">Crypto Assets</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4 mb-12">
            <Link
              href="/dashboard/deposit"
              className="p-4 rounded-xl border border-primary/30 bg-card/50 hover:bg-card hover:border-primary transition-all text-center group"
            >
              <ArrowDownLeft className="w-5 md:w-6 h-5 md:h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-xs md:text-sm">Deposit</p>
            </Link>

            <Link
              href="/dashboard/transfer"
              className="p-4 rounded-xl border border-primary/30 bg-card/50 hover:bg-card hover:border-primary transition-all text-center group"
            >
              <Send className="w-5 md:w-6 h-5 md:h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-xs md:text-sm">Transfer</p>
            </Link>

            <Link
              href="/dashboard/withdraw"
              className="p-4 rounded-xl border border-primary/30 bg-card/50 hover:bg-card hover:border-primary transition-all text-center group"
            >
              <ArrowUpRight className="w-5 md:w-6 h-5 md:h-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-xs md:text-sm">Withdraw</p>
            </Link>

            <Link
              href="/dashboard/profile"
              className="p-4 rounded-xl border border-primary/30 bg-card/50 hover:bg-card hover:border-primary transition-all text-center group"
            >
              <div className="w-5 md:w-6 h-5 md:h-6 rounded-full bg-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-xs md:text-sm">Profile</p>
            </Link>
          </div>

          {/* Recent Transactions */}
          <div className="p-6 md:p-6 rounded-xl border border-border bg-card/50">
            <h3 className="text-lg md:text-xl font-bold mb-6">Recent Transactions</h3>
            {user.transactions.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-sm md:text-base">
                  No transactions yet. Start by making a deposit!
                </p>
              </div>
            ) : (
              <div className="space-y-4 overflow-x-auto">
                {user.transactions
                  .slice(-5)
                  .reverse()
                  .map((tx, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 rounded-lg bg-background/50 gap-2 md:gap-4 min-w-min md:min-w-full"
                    >
                      <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            tx.type === "deposit" ? "bg-green-500/20" : "bg-blue-500/20"
                          }`}
                        >
                          {tx.type === "deposit" ? (
                            <ArrowDownLeft className="w-5 h-5 text-green-400" />
                          ) : (
                            <Send className="w-5 h-5 text-blue-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold capitalize text-sm md:text-base">{tx.type}</p>
                          <p className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-sm md:text-base flex-shrink-0">${tx.amount.toFixed(2)}</p>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
