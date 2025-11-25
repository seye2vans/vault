"use client"

import { useState, useEffect } from "react"
import { CheckCircle, X } from "lucide-react"

interface PaymentSuccessModalProps {
  isOpen: boolean
  amount: number
  recipient?: string
  onClose: () => void
}

export function PaymentSuccessModal({ isOpen, amount, recipient, onClose }: PaymentSuccessModalProps) {
  const [isVisible, setIsVisible] = useState(isOpen)

  useEffect(() => {
    setIsVisible(isOpen)
  }, [isOpen])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-primary/30 rounded-xl max-w-md w-full p-8 relative animate-in fade-in zoom-in-95">
        {/* Close Button */}
        <button
          onClick={() => {
            setIsVisible(false)
            onClose()
          }}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-green-500/20 rounded-full animate-pulse" />
            <CheckCircle className="w-16 h-16 text-green-400 relative" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-muted-foreground mb-4">Your transaction has been completed successfully.</p>

          {/* Amount Display */}
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 mb-4">
            <p className="text-sm text-muted-foreground mb-1">Amount Transferred</p>
            <p className="text-3xl font-bold text-green-400">${amount.toFixed(2)}</p>
          </div>

          {/* Recipient Info */}
          {recipient && (
            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Recipient</p>
              <p className="font-semibold text-foreground break-all">{recipient}</p>
            </div>
          )}
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            setIsVisible(false)
            onClose()
          }}
          className="w-full py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-green-500/50 transition-all"
        >
          Done
        </button>

        {/* Footer Message */}
        <p className="text-xs text-muted-foreground text-center mt-4">The recipient will receive funds immediately.</p>
      </div>
    </div>
  )
}
