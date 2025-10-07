"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { portfolioStocks } from "@/lib/mock-data"
import { AddStockDialog } from "@/components/portfolio/add-stock-dialog"

export function PortfolioTable() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Your Holdings</CardTitle>
          <Button onClick={() => setIsAddDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Stock
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Symbol</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="text-right">Shares</TableHead>
                  <TableHead className="text-right">Buy Price</TableHead>
                  <TableHead className="text-right">Current Price</TableHead>
                  <TableHead className="text-right">Gain/Loss</TableHead>
                  <TableHead className="text-right">Total Value</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {portfolioStocks.map((stock) => {
                  const totalValue = stock.shares * stock.currentPrice
                  const gainLoss = stock.shares * stock.change
                  const isPositive = stock.changePercent >= 0

                  return (
                    <TableRow key={stock.id}>
                      <TableCell className="font-semibold">{stock.symbol}</TableCell>
                      <TableCell>{stock.name}</TableCell>
                      <TableCell className="text-right">{stock.shares}</TableCell>
                      <TableCell className="text-right">₦{stock.buyPrice.toFixed(2)}</TableCell>
                      <TableCell className="text-right">₦{stock.currentPrice.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex flex-col items-end">
                          <span className={isPositive ? "text-accent" : "text-destructive"}>
                            {isPositive ? "+" : ""}₦{Math.abs(gainLoss).toFixed(2)}
                          </span>
                          <Badge
                            variant={isPositive ? "default" : "destructive"}
                            className={isPositive ? "bg-accent text-accent-foreground" : ""}
                          >
                            {isPositive ? "+" : ""}
                            {stock.changePercent.toFixed(2)}%
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-semibold">₦{totalValue.toFixed(2)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AddStockDialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen} />
    </>
  )
}
