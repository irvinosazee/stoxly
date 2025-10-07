"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from "lucide-react"
import { useState, useEffect } from "react"
import { fetchPortfolioData, calculatePortfolioStats, formatNaira, type PortfolioStock } from "@/lib/api-client"

export function DashboardOverview() {
  const [portfolioStocks, setPortfolioStocks] = useState<PortfolioStock[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadPortfolioData = async () => {
      try {
        setIsLoading(true)
        const data = await fetchPortfolioData()
        setPortfolioStocks(data)
      } catch (error) {
        console.error('Failed to load portfolio data:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolioData()
  }, [])

  const portfolioStats = calculatePortfolioStats(portfolioStocks)
  const isPositive = portfolioStats.totalGainLoss >= 0

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Card key={index} className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-800 rounded w-3/4 mb-3"></div>
                <div className="h-8 bg-gray-800 rounded w-1/2 mb-3"></div>
                <div className="h-3 bg-gray-800 rounded w-1/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const statsData = [
    {
      title: "Total Portfolio Value",
      value: formatNaira(portfolioStats.totalCurrent),
      icon: Wallet,
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-900/30",
      gradient: "from-emerald-900/20 to-emerald-800/20",
    },
    {
      title: "Total Gain/Loss",
      value: `${isPositive ? "+" : ""}${formatNaira(Math.abs(portfolioStats.totalGainLoss))}`,
      change: `${isPositive ? "+" : ""}${portfolioStats.totalGainLossPercent.toFixed(2)}%`,
      icon: isPositive ? TrendingUp : TrendingDown,
      iconColor: isPositive ? "text-green-400" : "text-red-400",
      iconBg: isPositive ? "bg-green-900/30" : "bg-red-900/30",
      changeColor: isPositive ? "text-green-400" : "text-red-400",
      gradient: isPositive ? "from-green-900/20 to-green-800/20" : "from-red-900/20 to-red-800/20",
    },
    {
      title: "Total Invested",
      value: formatNaira(portfolioStats.totalInvested),
      icon: PiggyBank,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-900/30",
      gradient: "from-blue-900/20 to-blue-800/20",
    },
    {
      title: "Total Stocks",
      value: portfolioStats.totalStocks.toString(),
      icon: TrendingUp,
      iconColor: "text-purple-400",
      iconBg: "bg-purple-900/30",
      gradient: "from-purple-900/20 to-purple-800/20",
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat, index) => (
        <Card key={index} className={`bg-gradient-to-br ${stat.gradient} bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-200 hover:scale-105 shadow-xl`}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-400">{stat.title}</p>
                <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                {stat.change && (
                  <div className="flex items-center gap-1">
                    <p className={`text-sm font-semibold ${stat.changeColor}`}>{stat.change}</p>
                  </div>
                )}
              </div>
              <div className={`p-3 rounded-xl ${stat.iconBg} shadow-lg`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
