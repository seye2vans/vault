interface CryptoCardProps {
  crypto: {
    id: string
    symbol: string
    name: string
    image: string
    current_price: number
    price_change_percentage_24h: number
  }
}

export function CryptoCard({ crypto }: CryptoCardProps) {
  const isPositive = crypto.price_change_percentage_24h >= 0

  return (
    <div className="p-4 rounded-xl border border-border bg-card hover:bg-card/80 hover:border-primary/50 transition-all group cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <img src={crypto.image || "/placeholder.svg"} alt={crypto.name} className="w-8 h-8 rounded-full" />
          <div>
            <p className="font-semibold text-sm uppercase">{crypto.symbol}</p>
            <p className="text-xs text-muted-foreground">{crypto.name}</p>
          </div>
        </div>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded ${
            isPositive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
          }`}
        >
          {isPositive ? "+" : ""}
          {crypto.price_change_percentage_24h.toFixed(2)}%
        </span>
      </div>
      <div className="space-y-1">
        <p className="text-lg font-bold text-primary">
          $
          {crypto.current_price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </p>
        <p className="text-xs text-muted-foreground">24h Change</p>
      </div>
    </div>
  )
}
