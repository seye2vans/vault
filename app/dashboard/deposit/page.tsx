"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardNav } from "@/components/dashboard-nav"
import { ArrowDownLeft } from "lucide-react"

interface User {
  email: string
  username: string
  balance: number
  portfolio: Record<string, number>
  transactions: any[]
}

export default function DepositPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [amount, setAmount] = useState("")
  const [method, setMethod] = useState("bank")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleDeposit = () => {
    if (!amount || Number.parseFloat(amount) <= 0) {
      alert("Please enter a valid amount")
      return
    }

    setLoading(true)
    setTimeout(() => {
      if (user) {
        const updatedUser = {
          ...user,
          balance: user.balance + Number.parseFloat(amount),
          transactions: [
            ...user.transactions,
            {
              type: "deposit",
              amount: Number.parseFloat(amount),
              method,
              date: new Date().toISOString(),
            },
          ],
        }
        localStorage.setItem("user", JSON.stringify(updatedUser))
        setUser(updatedUser)
        setAmount("")
        alert("Deposit successful!")
        router.push("/dashboard")
      }
      setLoading(false)
    }, 1000)
  }

  if (!user) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
      <DashboardNav user={user} />

      <div className="pt-32 px-4 pb-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Deposit Funds</h1>
            <p className="text-muted-foreground">Add funds to your CryptoVault account</p>
          </div>

          <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <ArrowDownLeft className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="font-semibold">Deposit to Account</p>
                <p className="text-sm text-muted-foreground">Add USD to your balance</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Deposit Method</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="bank">Bank Transfer</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="crypto">Crypto Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Amount (USD)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  <span className="px-4 py-2 rounded-lg border border-border bg-background text-muted-foreground flex items-center">
                    USD
                  </span>
                </div>
              </div>

              {amount && (
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <p className="text-sm text-muted-foreground mb-1">Deposit Amount</p>
                  <p className="text-2xl font-bold text-primary">${Number.parseFloat(amount).toFixed(2)}</p>
                </div>
              )}

              <button
                onClick={handleDeposit}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50"
              >
                {loading ? "Processing..." : "Confirm Deposit"}
              </button>

              <p className="text-xs text-muted-foreground text-center">
                Your deposit will be processed instantly. Funds will be available in your account immediately.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
