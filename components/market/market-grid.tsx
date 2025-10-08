"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { trendingStocks } from "@/lib/mock-data"
import { TrendingUp, TrendingDown, Plus } from "lucide-react"
import { StockDetailDialog } from "@/components/market/stock-detail-dialog"
import { AddToPortfolioDialog } from "@/components/market/add-to-portfolio-dialog"

export function MarketGrid() {
  const [selectedStock, setSelectedStock] = useState<string | null>(null)
  const [portfolioDialogStock, setPortfolioDialogStock] = useState<{
    symbol: string
    name: string
    price: number
  } | null>(null)

  const handlePortfolioAdded = () => {
    // Could add success feedback or refresh if needed
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {trendingStocks.map((stock) => {
          const isPositive = stock.changePercent >= 0

          return (
            <Card key={stock.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{stock.symbol}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{stock.name}</p>
                  </div>
                  {isPositive ? (
                    <TrendingUp className="w-5 h-5 text-accent" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-2xl font-bold">${stock.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-sm font-medium ${isPositive ? "text-accent" : "text-destructive"}`}>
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

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Volume</p>
                    <p className="font-medium">{stock.volume}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Market Cap</p>
                    <p className="font-medium">{stock.marketCap}</p>
                  </div>
                </div>

                <Badge variant="secondary" className="w-fit">
                  {stock.sector}
                </Badge>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setSelectedStock(stock.id)}>
                    View Details
                  </Button>
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => setPortfolioDialogStock({
                      symbol: stock.symbol,
                      name: stock.name,
                      price: stock.price
                    })}
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add to Portfolio
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <StockDetailDialog
        stockId={selectedStock}
        open={!!selectedStock}
        onOpenChange={(open) => !open && setSelectedStock(null)}
      />

      <AddToPortfolioDialog
        open={!!portfolioDialogStock}
        onOpenChange={(open) => !open && setPortfolioDialogStock(null)}
        stockSymbol={portfolioDialogStock?.symbol || ""}
        stockName={portfolioDialogStock?.name || ""}
        currentPrice={portfolioDialogStock?.price || 0}
        onStockAdded={handlePortfolioAdded}
      />
    </>
  )
}
