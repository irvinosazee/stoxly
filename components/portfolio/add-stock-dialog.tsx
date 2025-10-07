"use client"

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

interface AddStockDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddStockDialog({ open, onOpenChange }: AddStockDialogProps) {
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
            <Input id="symbol" placeholder="e.g., AAPL" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="shares">Number of Shares</Label>
            <Input id="shares" type="number" placeholder="e.g., 10" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="buyPrice">Buy Price</Label>
            <Input id="buyPrice" type="number" step="0.01" placeholder="e.g., 150.25" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => onOpenChange(false)}>Add Stock</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
