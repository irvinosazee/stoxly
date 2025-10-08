"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2, RefreshCw } from "lucide-react"
import { toast } from "sonner"
import { DeleteConfirmationPopover } from "./delete-confirmation-popover"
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
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [stockToDelete, setStockToDelete] = useState<PortfolioData | null>(null)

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

  const loadPortfolioData = async (isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setIsRefreshing(true)
      } else {
        setIsLoading(true)
      }

      // Get investments from database
      const response = await fetch('/api/investments', {
        cache: 'no-store', // Ensure fresh data
        headers: {
          'Cache-Control': 'no-cache'
        }
      })
      const investments: Investment[] = await response.json()

      // Get real-time stock prices from Alpha Vantage API
      let currentPrices: Record<string, number> = {}

      if (investments.length > 0) {
        const symbols = [...new Set(investments.map(inv => inv.stockSymbol))] // Get unique symbols
        const symbolsQuery = symbols.join(',')

        try {
          console.log('📊 Fetching stock prices for:', symbols)
          const pricesResponse = await fetch(`/api/stocks/quotes?symbols=${symbolsQuery}`, {
            cache: 'no-store',
            headers: { 'Cache-Control': 'no-cache' }
          })

          if (pricesResponse.ok) {
            const pricesData = await pricesResponse.json()
            currentPrices = Object.fromEntries(
              Object.entries(pricesData).map(([symbol, quote]: [string, any]) => [
                symbol,
                quote.price
              ])
            )
            console.log('✅ Successfully fetched stock prices (mix of real-time and fallback data)')

            // Show user-friendly message about data source
            toast.success('Portfolio updated with latest market data', {
              description: 'Showing mix of real-time and demo data'
            })
          } else {
            console.warn('⚠️ Failed to fetch stock prices, using demo data')
            toast.info('Using demo market data', {
              description: 'Real-time data temporarily unavailable'
            })
          }
        } catch (error) {
          console.error('❌ Error fetching stock prices:', error)
          toast.info('Using demo market data', {
            description: 'Unable to connect to market data service'
          })
        }
      }

      const portfolioData: PortfolioData[] = investments.map(investment => {
        // Use real-time price if available, otherwise fallback to buy price + 5%
        const currentPrice = currentPrices[investment.stockSymbol] || investment.buyPrice * 1.05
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
      toast.error('Failed to load portfolio data')
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    loadPortfolioData()
  }, [])

  const handleDeleteClick = (stock: PortfolioData) => {
    setStockToDelete(stock)
  }

  const handleConfirmDelete = async () => {
    if (!stockToDelete) return

    try {
      console.log(`Attempting to delete investment with ID: ${stockToDelete.id}`)

      const response = await fetch(`/api/investments/${stockToDelete.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      console.log(`Delete response status: ${response.status}`)

      if (response.ok) {
        toast.success(`${stockToDelete.stockSymbol} removed from portfolio`)
        setStockToDelete(null) // Close the popover
        await loadPortfolioData(true) // Refresh with refresh state
        console.log('Data refreshed successfully')
      } else {
        const errorData = await response.json()
        console.error('Delete failed:', errorData)
        toast.error(`Failed to remove ${stockToDelete.stockSymbol}: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Failed to remove stock:', error)
      toast.error(`Error removing ${stockToDelete.stockSymbol}. Please try again.`)
    }
  }

  const handleCancelDelete = () => {
    setStockToDelete(null)
  }

  const handleRefresh = () => {
    loadPortfolioData(true)
    toast.success('Portfolio data refreshed')
  }

  return (
    <>
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white text-xl font-semibold">Your Portfolio</CardTitle>
              <p className="text-gray-400 text-sm mt-1">
                Track your investments and see profit/loss performance
              </p>
            </div>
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
                            onClick={() => handleDeleteClick(stock)}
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

      {stockToDelete && (
        <DeleteConfirmationPopover
          stockSymbol={stockToDelete.stockSymbol}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </>
  )
}
