"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { fetchPortfolioData, calculatePortfolioStats, formatNaira, type PortfolioStock } from "@/lib/api-client"

export function PortfolioSummary() {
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

  const stats = calculatePortfolioStats(portfolioStocks)
  const isPositive = stats.totalGainLoss >= 0

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-700 rounded w-3/4 mb-3"></div>
                <div className="h-8 bg-gray-700 rounded w-1/2"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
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
            {formatNaira(stats.totalInvested)}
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
            {formatNaira(stats.totalCurrent)}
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
            {isPositive ? "+" : ""}{formatNaira(Math.abs(stats.totalGainLoss))}
          </p>
          <p className={`text-sm font-semibold mt-2 ${isPositive ? "text-green-400" : "text-red-400"}`}>
            {isPositive ? "+" : ""}
            {stats.totalGainLossPercent.toFixed(2)}%
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
