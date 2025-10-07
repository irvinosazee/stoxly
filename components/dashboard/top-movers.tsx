"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { portfolioStocks } from "@/lib/mock-data"
import { TrendingUp, TrendingDown } from "lucide-react"

export function TopMovers() {
  const sortedStocks = [...portfolioStocks].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
  const topGainers = sortedStocks.filter((s) => s.changePercent > 0).slice(0, 3)
  const topLosers = sortedStocks.filter((s) => s.changePercent < 0).slice(0, 3)

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            Top Gainers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topGainers.map((stock) => (
              <div key={stock.id} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{stock.symbol}</p>
                  <p className="text-sm text-muted-foreground">{stock.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₦{stock.currentPrice.toFixed(2)}</p>
                  <Badge variant="default" className="bg-accent text-accent-foreground">
                    +{stock.changePercent.toFixed(2)}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-destructive" />
            Top Losers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topLosers.length > 0 ? (
              topLosers.map((stock) => (
                <div key={stock.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{stock.symbol}</p>
                    <p className="text-sm text-muted-foreground">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₦{stock.currentPrice.toFixed(2)}</p>
                    <Badge variant="destructive">{stock.changePercent.toFixed(2)}%</Badge>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No losing stocks today!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
