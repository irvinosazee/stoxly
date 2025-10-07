"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"
import { useState, useEffect } from "react"
import { fetchPopularStocks, formatNaira, type StockQuote } from "@/lib/api-client"

export function TopMovers() {
  const [stocks, setStocks] = useState<StockQuote[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadStocks = async () => {
      try {
        setIsLoading(true)
        const popularStocks = await fetchPopularStocks()
        setStocks(popularStocks)
      } catch (error) {
        console.error('Failed to load stocks:', error)
      } finally {
        setIsLoading(false)
      }
    }

    loadStocks()
  }, [])

  const sortedStocks = [...stocks].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
  const topGainers = sortedStocks.filter((s) => s.changePercent > 0).slice(0, 3)
  const topLosers = sortedStocks.filter((s) => s.changePercent < 0).slice(0, 3)

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-white">
            <div className="p-2 bg-green-900/30 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            Top Gainers
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse bg-gray-800/50 rounded-lg p-4">
                  <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {topGainers.map((stock, index) => (
                <div key={`${stock.symbol}-${index}`} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-all duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-900/30 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{stock.symbol}</p>
                      <p className="text-sm text-gray-400">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-white">{formatNaira(stock.priceNGN)}</p>
                    <Badge className="bg-green-900/30 text-green-400 border-green-800 hover:bg-green-900/50">
                      +{stock.changePercent.toFixed(2)}%
                    </Badge>
                  </div>
                </div>
              ))}
                {topGainers.length === 0 && !isLoading && (
                  <div className="text-center py-8">
                    <p className="text-gray-400">No gainers today!</p>
                  </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-white">
            <div className="p-2 bg-red-900/30 rounded-lg">
              <TrendingDown className="w-5 h-5 text-red-400" />
            </div>
            Top Losers
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse bg-gray-800/50 rounded-lg p-4">
                  <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-700 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
                {topLosers.length > 0 ? (
                  topLosers.map((stock, index) => (
                    <div key={`${stock.symbol}-${index}`} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-all duration-200">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-900/30 rounded-full flex items-center justify-center">
                          <TrendingDown className="w-5 h-5 text-red-400" />
                        </div>
                        <div>
                        <p className="font-semibold text-white">{stock.symbol}</p>
                        <p className="text-sm text-gray-400">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-white">{formatNaira(stock.priceNGN)}</p>
                      <Badge className="bg-red-900/30 text-red-400 border-red-800 hover:bg-red-900/50">
                        {stock.changePercent.toFixed(2)}%
                      </Badge>
                    </div>
                  </div>
                ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-400">No losing stocks today!</p>
                  </div>
                )}
              </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
