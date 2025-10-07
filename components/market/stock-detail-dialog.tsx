"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { trendingStocks } from "@/lib/mock-data"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StockDetailDialogProps {
  stockId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function StockDetailDialog({ stockId, open, onOpenChange }: StockDetailDialogProps) {
  const stock = trendingStocks.find((s) => s.id === stockId)

  if (!stock) return null

  const isPositive = stock.changePercent >= 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl">{stock.symbol}</DialogTitle>
              <DialogDescription className="text-base mt-1">{stock.name}</DialogDescription>
            </div>
            {isPositive ? (
              <TrendingUp className="w-6 h-6 text-accent" />
            ) : (
              <TrendingDown className="w-6 h-6 text-destructive" />
            )}
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <p className="text-4xl font-bold">${stock.price.toFixed(2)}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-lg font-medium ${isPositive ? "text-accent" : "text-destructive"}`}>
                {isPositive ? "+" : ""}
                {stock.change.toFixed(2)}
              </span>
              <Badge
                variant={isPositive ? "default" : "destructive"}
                className={isPositive ? "bg-accent text-accent-foreground" : ""}
              >
                {isPositive ? "+" : ""}
                {stock.changePercent.toFixed(2)}%
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Volume</p>
              <p className="text-lg font-semibold">{stock.volume}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Market Cap</p>
              <p className="text-lg font-semibold">{stock.marketCap}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Sector</p>
              <Badge variant="secondary">{stock.sector}</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">52W High</p>
              <p className="text-lg font-semibold">₦925.40</p>
            </div>
          </div>

          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground mb-2">AI Insight</p>
            <p className="text-sm">
              {stock.symbol} shows strong momentum with {isPositive ? "positive" : "negative"} market sentiment. The
              stock is currently trading {isPositive ? "above" : "below"} its 50-day moving average, indicating{" "}
              {isPositive ? "bullish" : "bearish"} technical signals.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>Add to Portfolio</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
