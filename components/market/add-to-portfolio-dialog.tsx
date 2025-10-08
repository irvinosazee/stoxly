"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

interface AddToPortfolioDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    stockSymbol: string
    stockName: string
    currentPrice: number
    onStockAdded?: () => void
}

export function AddToPortfolioDialog({
    open,
    onOpenChange,
    stockSymbol,
    stockName,
    currentPrice,
    onStockAdded,
}: AddToPortfolioDialogProps) {
    const [formData, setFormData] = useState({
        quantity: "",
        buyPrice: currentPrice.toString(),
    })
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.quantity || !formData.buyPrice) {
            toast.error("Please fill in all fields")
            return
        }

        const quantity = parseFloat(formData.quantity)
        const buyPrice = parseFloat(formData.buyPrice)

        if (quantity <= 0 || buyPrice <= 0) {
            toast.error("Quantity and price must be greater than 0")
            return
        }

        setIsLoading(true)
        try {
            const response = await fetch('/api/investments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    stockSymbol,
                    stockName,
                    quantity,
                    buyPrice,
                }),
            })

            if (response.ok) {
                toast.success(`Added ${stockSymbol} to your portfolio!`)
                onStockAdded?.()
                onOpenChange(false)
                setFormData({
                    quantity: "",
                    buyPrice: currentPrice.toString(),
                })
            } else {
                const error = await response.json()
                toast.error(error.error || "Failed to add stock to portfolio")
            }
        } catch (error) {
            toast.error("Something went wrong")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md bg-gray-900 border-gray-800">
                <DialogHeader>
                    <DialogTitle className="text-white text-xl">
                        Add {stockSymbol} to Portfolio
                    </DialogTitle>
                    <p className="text-gray-400 text-sm">
                        {stockName} • Current Price: ${currentPrice.toFixed(2)}
                    </p>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="quantity" className="text-gray-300">
                            Number of Shares
                        </Label>
                        <Input
                            id="quantity"
                            type="number"
                            placeholder="e.g., 10"
                            step="0.001"
                            min="0.001"
                            value={formData.quantity}
                            onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
                            className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="buyPrice" className="text-gray-300">
                            Purchase Price per Share ($)
                        </Label>
                        <Input
                            id="buyPrice"
                            type="number"
                            placeholder="e.g., 150.50"
                            step="0.01"
                            min="0.01"
                            value={formData.buyPrice}
                            onChange={(e) => setFormData(prev => ({ ...prev, buyPrice: e.target.value }))}
                            className="bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                        />
                        <p className="text-xs text-gray-500">
                            Leave as current price or enter your actual purchase price
                        </p>
                    </div>

                    <div className="bg-gray-800/50 p-3 rounded-lg">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Total Investment:</span>
                            <span className="text-white font-medium">
                                ${formData.quantity && formData.buyPrice
                                    ? (parseFloat(formData.quantity) * parseFloat(formData.buyPrice)).toFixed(2)
                                    : "0.00"
                                }
                            </span>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="flex-1 bg-green-600 hover:bg-green-700"
                            disabled={isLoading}
                        >
                            {isLoading ? "Adding..." : "Add to Portfolio"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}