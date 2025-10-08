"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Plus, RefreshCw } from "lucide-react"
import { StockDetailDialog } from "@/components/market/stock-detail-dialog"
import { AddToPortfolioDialog } from "@/components/market/add-to-portfolio-dialog"

interface MarketStock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume?: string
  marketCap?: string
  sector: string
}

export function MarketGrid() {
  const [selectedStock, setSelectedStock] = useState<string | null>(null)
  const [portfolioDialogStock, setPortfolioDialogStock] = useState<{
    symbol: string
    name: string
    price: number
  } | null>(null)
  const [marketStocks, setMarketStocks] = useState<MarketStock[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Popular stocks with company info
  const stocksList = [
    { symbol: 'NVDA', name: 'NVIDIA Corporation', sector: 'Technology' },
    { symbol: 'META', name: 'Meta Platforms Inc.', sector: 'Technology' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer Cyclical' },
    { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Technology' },
    { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology' },
    { symbol: 'TSLA', name: 'Tesla, Inc.', sector: 'Consumer Cyclical' },
    { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'Communication Services' },
  ]

  const loadMarketData = async (isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true)
      } else {
        setIsLoading(true)
      }

      const symbols = stocksList.map(stock => stock.symbol).join(',')
      console.log('Fetching market data for:', symbols)

      const response = await fetch(`/api/stocks/quotes?symbols=${symbols}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' }
      })

      if (response.ok) {
        const quotesData = await response.json()

        const marketData: MarketStock[] = stocksList.map(stock => {
          const quote = quotesData[stock.symbol]
          return {
            symbol: stock.symbol,
            name: stock.name,
            sector: stock.sector,
            price: quote?.price || 100,
            change: quote?.change || 1,
            changePercent: quote?.changePercent || 1,
            volume: '0',
            marketCap: '0B',
          }
        })

        setMarketStocks(marketData)
        console.log('Market data loaded successfully')
      } else {
        console.warn('Failed to fetch market data')
      }
    } catch (error) {
      console.error('Error fetching market data:', error)
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    loadMarketData()
  }, [])

  const handlePortfolioAdded = () => {
    // Could add success feedback or refresh if needed
  }

  const handleRefresh = () => {
    loadMarketData(true)
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Popular Stocks</h2>
          <div className="animate-pulse h-10 bg-gray-700 rounded w-24"></div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-800">
              <CardContent className="p-6 space-y-3">
                <div className="animate-pulse h-6 bg-gray-700 rounded w-20"></div>
                <div className="animate-pulse h-4 bg-gray-700 rounded w-32"></div>
                <div className="animate-pulse h-8 bg-gray-700 rounded w-24"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Popular Stocks</h2>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          variant="outline"
          size="sm"
          className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {marketStocks.map((stock) => {
          const isPositive = stock.changePercent >= 0

          return (
            <Card key={stock.symbol} className="hover:shadow-lg transition-shadow bg-gray-900/50 border-gray-800 backdrop-blur-sm">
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
                  <Button variant="outline" className="flex-1" onClick={() => setSelectedStock(stock.symbol)}>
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
        stockSymbol={selectedStock}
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
