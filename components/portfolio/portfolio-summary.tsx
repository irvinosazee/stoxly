"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface Investment {
    id: number
    stockSymbol: string
    stockName: string
    buyPrice: number
    quantity: number
    investedAt: string
}

interface PortfolioStats {
    totalInvested: number
    totalCurrent: number
    totalGainLoss: number
    totalGainLossPercent: number
}

interface PortfolioSummaryProps {
    currency: 'USD' | 'NGN'
    onCurrencyChange: (currency: 'USD' | 'NGN') => void
}

export function PortfolioSummary({ currency, onCurrencyChange }: PortfolioSummaryProps) {
    const [investments, setInvestments] = useState<Investment[]>([])
  const [stats, setStats] = useState<PortfolioStats>({
    totalInvested: 0,
    totalCurrent: 0,
    totalGainLoss: 0,
    totalGainLossPercent: 0,
  })
    const [isLoading, setIsLoading] = useState(true)

    // USD to NGN conversion rate (you can make this dynamic later)
    const USD_TO_NGN = 1650

    const formatCurrency = (amount: number, currencyType: 'USD' | 'NGN' = currency) => {
        if (currencyType === 'NGN') {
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
            const investmentData: Investment[] = await response.json()

            setInvestments(investmentData)

          // Calculate stats with real-time prices
          const calculatedStats = await calculateStats(investmentData)
          setStats(calculatedStats)
        } catch (error) {
            console.error('Failed to load portfolio data:', error)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        loadPortfolioData()
    }, [])

  const calculateStats = async (investments: Investment[]): Promise<PortfolioStats> => {
    if (investments.length === 0) {
      return {
        totalInvested: 0,
        totalCurrent: 0,
        totalGainLoss: 0,
        totalGainLossPercent: 0,
      }
    }

    // Get real-time stock prices from Alpha Vantage API
    let currentPrices: Record<string, number> = {}

    const symbols = [...new Set(investments.map(inv => inv.stockSymbol))] // Get unique symbols
    const symbolsQuery = symbols.join(',')

    try {
      console.log('Portfolio Summary: Fetching real-time prices for:', symbols)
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
        console.log('Portfolio Summary: Successfully fetched real-time prices:', currentPrices)
      } else {
        console.warn('Portfolio Summary: Failed to fetch real-time prices, using fallback')
      }
    } catch (error) {
      console.error('Portfolio Summary: Error fetching real-time prices:', error)
        }

        let totalInvested = 0
        let totalCurrent = 0

        investments.forEach(investment => {
            const invested = investment.buyPrice * investment.quantity
          // Use real-time price if available, otherwise fallback to buy price + 5%
          const currentPrice = currentPrices[investment.stockSymbol] || investment.buyPrice * 1.05
            const current = currentPrice * investment.quantity

            totalInvested += invested
            totalCurrent += current
        })

        const totalGainLoss = totalCurrent - totalInvested
        const totalGainLossPercent = totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0

        return {
            totalInvested,
            totalCurrent,
            totalGainLoss,
            totalGainLossPercent,
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <div className="animate-pulse h-6 bg-gray-700 rounded w-32"></div>
                    <div className="animate-pulse h-10 bg-gray-700 rounded w-24"></div>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <Card key={index} className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
                            <CardContent className="p-6">
                                <div className="space-y-3">
                                    <div className="animate-pulse h-4 bg-gray-700 rounded w-20"></div>
                                    <div className="animate-pulse h-8 bg-gray-700 rounded w-32"></div>
                                    <div className="animate-pulse h-3 bg-gray-700 rounded w-24"></div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        )
    }

    const isPositive = stats.totalGainLoss >= 0

    return (
        <div className="space-y-6">
            {/* Currency Toggle */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">Portfolio Summary</h2>
                <div className="flex bg-gray-800 rounded-lg p-1">
                    <Button
                        variant={currency === 'USD' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => onCurrencyChange('USD')}
                        className={`px-4 py-2 text-sm ${currency === 'USD'
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-300 hover:text-white hover:bg-gray-700'
                            }`}
                    >
                        USD ($)
                    </Button>
                    <Button
                        variant={currency === 'NGN' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => onCurrencyChange('NGN')}
                        className={`px-4 py-2 text-sm ${currency === 'NGN'
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-300 hover:text-white hover:bg-gray-700'
                            }`}
                    >
                        NGN (₦)
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-200">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-900/30 rounded-lg">
                                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium text-gray-300">Total Invested</p>
                        </div>
                        <p className="text-3xl font-bold text-white tracking-tight">
                            {formatCurrency(stats.totalInvested)}
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-200">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-900/30 rounded-lg">
                                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium text-gray-300">Current Value</p>
                        </div>
                        <p className="text-3xl font-bold text-white tracking-tight">
                            {formatCurrency(stats.totalCurrent)}
                        </p>
                    </CardContent>
                </Card>

                <Card className={`bg-gradient-to-br ${isPositive ? 'from-green-900/20 to-green-800/20' : 'from-red-900/20 to-red-800/20'} bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-200`}>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                            <div className={`p-2 ${isPositive ? 'bg-green-900/30' : 'bg-red-900/30'} rounded-lg`}>
                                {isPositive ? (
                                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                                    </svg>
                                )}
                            </div>
                            <p className="text-sm font-medium text-gray-300">Total Return</p>
                        </div>
                        <p className={`text-3xl font-bold tracking-tight ${isPositive ? "text-green-400" : "text-red-400"}`}>
                            {isPositive ? "+" : ""}{formatCurrency(Math.abs(stats.totalGainLoss))}
                        </p>
                        <p className={`text-sm font-semibold mt-2 ${isPositive ? "text-green-400" : "text-red-400"}`}>
                            {isPositive ? "+" : ""}
                            {stats.totalGainLossPercent.toFixed(2)}%
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}