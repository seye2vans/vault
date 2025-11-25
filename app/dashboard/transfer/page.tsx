"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardNav } from "@/components/dashboard-nav"
import { PaymentSuccessModal } from "../../../components/payment-success-modal"
import { Send } from "lucide-react"

interface User {
  email: string
  username: string
  balance: number
  portfolio: Record<string, number>
  transactions: any[]
}

export default function TransferPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [recipient, setRecipient] = useState("")
  const [amount, setAmount] = useState("")
  const [loading, setLoading] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [successAmount, setSuccessAmount] = useState(0)
  const [successRecipient, setSuccessRecipient] = useState("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const handleTransfer = () => {
    if (!recipient || !amount || Number.parseFloat(amount) <= 0) {
      alert("Please fill in all fields with valid values")
      return
    }

    if (Number.parseFloat(amount) > (user?.balance || 0)) {
      alert("Insufficient balance")
      return
    }

    setLoading(true)
    setTimeout(() => {
      if (user) {
        const transferAmount = Number.parseFloat(amount)
        const updatedUser = {
          ...user,
          balance: user.balance - transferAmount,
          transactions: [
            ...user.transactions,
            {
              type: "transfer",
              amount: transferAmount,
              recipient,
              date: new Date().toISOString(),
            },
          ],
        }
        localStorage.setItem("user", JSON.stringify(updatedUser))
        setUser(updatedUser)
        setSuccessAmount(transferAmount)
        setSuccessRecipient(recipient)
        setShowSuccessModal(true)
        setRecipient("")
        setAmount("")
      }
      setLoading(false)
    }, 1000)
  }

  const handleModalClose = () => {
    setShowSuccessModal(false)
    router.push("/dashboard")
  }

  if (!user) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
      <DashboardNav user={user} />

      <div className="pt-20 md:pt-32 px-4 pb-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Transfer Funds</h1>
            <p className="text-muted-foreground text-sm md:text-base">Send crypto to other users instantly</p>
          </div>

          <div className="p-6 md:p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Send className="w-6 h-6 text-blue-400" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm md:text-base">Transfer to User</p>
                <p className="text-xs md:text-sm text-muted-foreground">Send funds to another CryptoVault user</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Recipient Email</label>
                <input
                  type="email"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="recipient@example.com"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm md:text-base"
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
                    className="flex-1 px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm md:text-base"
                  />
                  <span className="px-3 md:px-4 py-2 rounded-lg border border-border bg-background text-muted-foreground flex items-center text-sm md:text-base">
                    USD
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Available: ${user.balance.toFixed(2)}</p>
              </div>

              {amount && (
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">Transfer Amount</p>
                  <p className="text-xl md:text-2xl font-bold text-blue-400">${Number.parseFloat(amount).toFixed(2)}</p>
                </div>
              )}

              <button
                onClick={handleTransfer}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 text-sm md:text-base"
              >
                {loading ? "Processing..." : "Send Transfer"}
              </button>

              <p className="text-xs text-muted-foreground text-center">
                Transfers are instant and secure. The recipient will receive funds immediately.
              </p>
            </div>
          </div>
        </div>
      </div>

      <PaymentSuccessModal
        isOpen={showSuccessModal}
        amount={successAmount}
        recipient={successRecipient}
        onClose={handleModalClose}
      />
    </main>
  )
}
