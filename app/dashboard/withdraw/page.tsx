"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardNav } from "@/components/dashboard-nav"
import { ArrowUpRight } from "lucide-react"

interface User {
  email: string
  username: string
  balance: number
  portfolio: Record<string, number>
  transactions: any[]
}

export default function WithdrawPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [amount, setAmount] = useState("")
  const [address, setAddress] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleWithdraw = () => {
    if (!amount || Number.parseFloat(amount) <= 0 || !address) {
      alert("Please fill in all fields")
      return
    }

    if (Number.parseFloat(amount) > (user?.balance || 0)) {
      alert("Insufficient balance")
      return
    }

    setLoading(true)
    setTimeout(() => {
      if (user) {
        const updatedUser = {
          ...user,
          balance: user.balance - Number.parseFloat(amount),
          transactions: [
            ...user.transactions,
            {
              type: "withdraw",
              amount: Number.parseFloat(amount),
              address,
              date: new Date().toISOString(),
            },
          ],
        }
        localStorage.setItem("user", JSON.stringify(updatedUser))
        setUser(updatedUser)
        setAmount("")
        setAddress("")
        alert("Withdrawal initiated! Your funds will be sent to the provided address.")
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
            <h1 className="text-3xl font-bold mb-2">Withdraw Funds</h1>
            <p className="text-muted-foreground">Withdraw your balance to an external wallet</p>
          </div>

          <div className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <ArrowUpRight className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <p className="font-semibold">Withdraw to Wallet</p>
                <p className="text-sm text-muted-foreground">Transfer funds to your crypto wallet</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Wallet Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="0x742d35Cc6634C0532925a3b844Bc9e7595f..."
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Amount (USD)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    max={user.balance}
                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  <span className="px-4 py-2 rounded-lg border border-border bg-background text-muted-foreground flex items-center">
                    USD
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Available: ${user.balance.toFixed(2)}</p>
              </div>

              {amount && (
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                  <p className="text-sm text-muted-foreground mb-1">Withdrawal Amount</p>
                  <p className="text-2xl font-bold text-red-400">${Number.parseFloat(amount).toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground mt-2">Processing time: 1-24 hours</p>
                </div>
              )}

              <button
                onClick={handleWithdraw}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50"
              >
                {loading ? "Processing..." : "Confirm Withdrawal"}
              </button>

              <p className="text-xs text-muted-foreground text-center">
                Withdrawals are processed within 1-24 hours. A transaction fee may apply.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
