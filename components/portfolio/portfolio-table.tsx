"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2 } from "lucide-react"
interface Investment {
  id: number
  stockSymbol: string
  stockName: string
  buyPrice: number
  quantity: number
  investedAt: string
}

interface PortfolioData extends Investment {
  currentPrice: number
  currentValue: number
  totalInvested: number
  gainLoss: number
  gainLossPercent: number
}

interface PortfolioTableProps {
  currency: 'USD' | 'NGN'
}

export function PortfolioTable({ currency }: PortfolioTableProps) {
  const [portfolioStocks, setPortfolioStocks] = useState<PortfolioData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // USD to NGN conversion rate
  const USD_TO_NGN = 1650

  const formatCurrency = (amount: number) => {
    if (currency === 'NGN') {
      return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
      }).format(amount * USD_TO_NGN)
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const loadPortfolioData = async () => {
    try {
      setIsLoading(true)

      // Get investments from database
      const response = await fetch('/api/investments')
      const investments: Investment[] = await response.json()

      // For now, we'll use mock current prices (you can integrate real API later)
      const mockCurrentPrices: Record<string, number> = {
        'AAPL': 178.25,
        'GOOGL': 140.50,
        'MSFT': 380.00,
        'TSLA': 248.50,
        'AMZN': 145.75,
        'META': 485.20,
        'NVDA': 875.30,
        'NFLX': 520.40,
      }

      const portfolioData: PortfolioData[] = investments.map(investment => {
        const currentPrice = mockCurrentPrices[investment.stockSymbol] || investment.buyPrice * 1.05 // 5% gain fallback
        const currentValue = currentPrice * investment.quantity
        const totalInvested = investment.buyPrice * investment.quantity
        const gainLoss = currentValue - totalInvested
        const gainLossPercent = (gainLoss / totalInvested) * 100

        return {
          ...investment,
          currentPrice,
          currentValue,
          totalInvested,
          gainLoss,
          gainLossPercent,
        }
      })

      setPortfolioStocks(portfolioData)
    } catch (error) {
      console.error('Failed to load portfolio data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadPortfolioData()
  }, [])

  const handleRemoveStock = async (id: number) => {
    try {
      const response = await fetch(`/api/investments/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        loadPortfolioData() // Refresh the list
      }
    } catch (error) {
      console.error('Failed to remove stock:', error)
    }
  }

  return (
    <>
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="border-b border-gray-800">
          <CardTitle className="text-white text-xl font-semibold">Your Portfolio</CardTitle>
          <p className="text-gray-400 text-sm mt-1">
            Track your investments and see profit/loss performance
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-gray-800 hover:bg-gray-800/50">
                  <TableHead className="text-gray-300 font-semibold">Stock</TableHead>
                  <TableHead className="text-gray-300 font-semibold">Quantity</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Buy Price</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Current Price</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Total Value</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Gain/Loss</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  // Loading skeleton
                  Array.from({ length: 3 }).map((_, index) => (
                    <TableRow key={index} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                      {Array.from({ length: 7 }).map((_, cellIndex) => (
                        <TableCell key={cellIndex} className="py-4">
                          <div className="animate-pulse h-4 bg-gray-700 rounded"></div>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : portfolioStocks.length === 0 ? (
                  <TableRow className="border-b border-gray-800/50">
                      <TableCell colSpan={7} className="text-center py-12 text-gray-400">
                        No investments yet. Go to Market to add stocks to your portfolio!
                    </TableCell>
                  </TableRow>
                ) : (
                  portfolioStocks.map((stock) => {
                    const isPositive = stock.gainLoss >= 0

                    return (
                      <TableRow key={stock.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                        <TableCell className="font-semibold text-white py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-900/30 rounded-full flex items-center justify-center">
                              <span className="text-sm font-bold text-blue-400">{stock.stockSymbol.charAt(0)}</span>
                            </div>
                            <div>
                              <div className="font-bold text-white">{stock.stockSymbol}</div>
                              <div className="text-sm text-gray-400">{stock.stockName}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-300 py-4 font-medium">{stock.quantity}</TableCell>
                        <TableCell className="text-right text-gray-300 py-4 font-medium">
                          {formatCurrency(stock.buyPrice)}
                        </TableCell>
                        <TableCell className="text-right text-white py-4 font-semibold">
                          {formatCurrency(stock.currentPrice)}
                        </TableCell>
                        <TableCell className="text-right text-white py-4 font-semibold">
                          {formatCurrency(stock.currentValue)}
                        </TableCell>
                        <TableCell className="text-right py-4">
                          <div className="flex flex-col items-end gap-1">
                            <span className={`font-semibold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                              {isPositive ? "+" : ""}{formatCurrency(Math.abs(stock.gainLoss))}
                            </span>
                            <Badge
                              className={`${isPositive
                                  ? "bg-green-900/30 text-green-400 border-green-800 hover:bg-green-900/50"
                                  : "bg-red-900/30 text-red-400 border-red-800 hover:bg-red-900/50"
                                }`}
                            >
                              {isPositive ? "+" : ""}
                              {stock.gainLossPercent.toFixed(2)}%
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell className="text-right py-4">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="hover:bg-red-900/30 text-gray-400 hover:text-red-400"
                            onClick={() => handleRemoveStock(stock.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>


    </>
  )
}
