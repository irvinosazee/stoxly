"use client"

import { Card, CardContent } from "@/components/ui/card"
import { portfolioStocks, calculatePortfolioValue, calculateTotalGainLoss } from "@/lib/mock-data"

export function PortfolioSummary() {
  const totalValue = calculatePortfolioValue(portfolioStocks)
  const totalInvested = portfolioStocks.reduce((total, stock) => total + stock.shares * stock.buyPrice, 0)
  const { amount: gainLoss, percent: gainLossPercent } = calculateTotalGainLoss(portfolioStocks)
  const isPositive = gainLoss >= 0

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardContent className="p-6">
          <p className="text-sm font-medium text-muted-foreground">Total Invested</p>
          <p className="text-2xl font-bold mt-2">
            ₦{totalInvested.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <p className="text-sm font-medium text-muted-foreground">Current Value</p>
          <p className="text-2xl font-bold mt-2">
            ₦{totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <p className="text-sm font-medium text-muted-foreground">Total Return</p>
          <p className={`text-2xl font-bold mt-2 ${isPositive ? "text-accent" : "text-destructive"}`}>
            {isPositive ? "+" : ""}₦
            {Math.abs(gainLoss).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className={`text-sm font-medium ${isPositive ? "text-accent" : "text-destructive"}`}>
            {isPositive ? "+" : ""}
            {gainLossPercent.toFixed(2)}%
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
