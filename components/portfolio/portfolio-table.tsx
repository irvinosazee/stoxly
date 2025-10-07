"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { fetchPortfolioData, formatNaira, type PortfolioStock } from "@/lib/api-client"
import { AddStockDialog } from "@/components/portfolio/add-stock-dialog"

export function PortfolioTable() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [portfolioStocks, setPortfolioStocks] = useState<PortfolioStock[]>([])
  const [isLoading, setIsLoading] = useState(true)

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

  useEffect(() => {
    loadPortfolioData()
  }, [])

  const handleStockAdded = () => {
    // Refresh data when a new stock is added
    loadPortfolioData()
  }

  return (
    <>
      <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-gray-800">
          <CardTitle className="text-white text-xl font-semibold">Your Holdings</CardTitle>
          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Stock
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-gray-800 hover:bg-gray-800/50">
                  <TableHead className="text-gray-300 font-semibold">Symbol</TableHead>
                  <TableHead className="text-gray-300 font-semibold">Name</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Shares</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Buy Price</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Current Price</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Gain/Loss</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Total Value</TableHead>
                  <TableHead className="text-right text-gray-300 font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  // Loading skeleton
                  Array.from({ length: 3 }).map((_, index) => (
                    <TableRow key={index} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                      {Array.from({ length: 8 }).map((_, cellIndex) => (
                        <TableCell key={cellIndex} className="py-4">
                          <div className="animate-pulse h-4 bg-gray-700 rounded"></div>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : portfolioStocks.length === 0 ? (
                  <TableRow className="border-b border-gray-800/50">
                    <TableCell colSpan={8} className="text-center py-12 text-gray-400">
                      No investments yet. Add your first stock to get started!
                    </TableCell>
                  </TableRow>
                ) : (
                  portfolioStocks.map((stock) => {
                    const isPositive = stock.gainLoss >= 0

                    return (
                      <TableRow key={stock.id} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                        <TableCell className="font-semibold text-white py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-900/30 rounded-full flex items-center justify-center">
                              <span className="text-xs font-bold text-blue-400">{stock.symbol.charAt(0)}</span>
                            </div>
                            {stock.symbol}
                          </div>
                        </TableCell>
                        <TableCell className="text-gray-300 py-4">{stock.name}</TableCell>
                        <TableCell className="text-right text-gray-300 py-4 font-medium">{stock.shares}</TableCell>
                        <TableCell className="text-right text-gray-300 py-4 font-medium">{formatNaira(stock.buyPrice)}</TableCell>
                        <TableCell className="text-right text-white py-4 font-semibold">{formatNaira(stock.currentPrice)}</TableCell>
                        <TableCell className="text-right py-4">
                          <div className="flex flex-col items-end gap-1">
                            <span className={`font-semibold ${isPositive ? "text-green-400" : "text-red-400"}`}>
                              {isPositive ? "+" : ""}{formatNaira(Math.abs(stock.gainLoss))}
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
                        <TableCell className="text-right font-semibold text-white py-4 text-lg">{formatNaira(stock.currentValue)}</TableCell>
                        <TableCell className="text-right py-4">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon" className="hover:bg-gray-700/50 text-gray-400 hover:text-white">
                              <Pencil className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="hover:bg-red-900/30 text-gray-400 hover:text-red-400">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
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

      <AddStockDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onStockAdded={handleStockAdded}
      />
    </>
  )
}
