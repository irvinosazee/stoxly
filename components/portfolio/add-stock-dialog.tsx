"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { addInvestment, fetchStockQuotes } from "@/lib/api-client"
import { toast } from "sonner"

interface AddStockDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onStockAdded?: () => void
}

export function AddStockDialog({ open, onOpenChange, onStockAdded }: AddStockDialogProps) {
  const [formData, setFormData] = useState({
    symbol: "",
    shares: "",
    buyPrice: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setFormData({ symbol: "", shares: "", buyPrice: "" })
  }

  const handleCancel = () => {
    resetForm()
    onOpenChange(false)
  }

  const handleSubmit = async () => {
    const { symbol, shares, buyPrice } = formData

    // Validation
    if (!symbol.trim() || !shares || !buyPrice) {
      toast.error("Please fill in all fields")
      return
    }

    const symbolUpper = symbol.trim().toUpperCase()
    const shareCount = parseInt(shares)
    const price = parseFloat(buyPrice)

    if (shareCount <= 0) {
      toast.error("Number of shares must be greater than 0")
      return
    }

    if (price <= 0) {
      toast.error("Buy price must be greater than 0")
      return
    }

    setIsLoading(true)

    try {
      // First, verify the stock symbol exists by fetching its quote
      const quotes = await fetchStockQuotes([symbolUpper])

      if (quotes.length === 0) {
        toast.error(`Stock symbol "${symbolUpper}" not found`)
        setIsLoading(false)
        return
      }

      const stockName = quotes[0].name || symbolUpper

      // Add the investment
      const result = await addInvestment({
        stockSymbol: symbolUpper,
        stockName,
        buyPrice: price,
        quantity: shareCount,
      })

      if (result) {
        toast.success(`Successfully added ${shareCount} shares of ${symbolUpper}`)
        resetForm()
        onOpenChange(false)
        onStockAdded?.()
      } else {
        toast.error("Failed to add stock to portfolio")
      }
    } catch (error) {
      console.error("Error adding stock:", error)
      toast.error("An error occurred while adding the stock")
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Stock to Portfolio</DialogTitle>
          <DialogDescription>Enter the details of the stock you want to add to your portfolio.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="symbol">Stock Symbol</Label>
            <Input
              id="symbol"
              placeholder="e.g., AAPL"
              value={formData.symbol}
              onChange={(e) => handleInputChange("symbol", e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="shares">Number of Shares</Label>
            <Input
              id="shares"
              type="number"
              placeholder="e.g., 10"
              value={formData.shares}
              onChange={(e) => handleInputChange("shares", e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="buyPrice">Buy Price ($)</Label>
            <Input
              id="buyPrice"
              type="number"
              step="0.01"
              placeholder="e.g., 150.25"
              value={formData.buyPrice}
              onChange={(e) => handleInputChange("buyPrice", e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Adding..." : "Add Stock"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
