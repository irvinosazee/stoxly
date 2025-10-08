"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, AlertTriangle } from "lucide-react"

interface DeleteConfirmationPopoverProps {
    stockSymbol: string
    onConfirm: () => void
    onCancel: () => void
}

export function DeleteConfirmationPopover({
    stockSymbol,
    onConfirm,
    onCancel
}: DeleteConfirmationPopoverProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <Card className="bg-gray-900 border-gray-800 w-full max-w-md mx-4">
                <CardHeader className="pb-4">
                    <CardTitle className="text-white flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-amber-500" />
                        Confirm Delete
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-gray-300">
                        Are you sure you want to remove <span className="font-semibold text-white">{stockSymbol}</span> from your portfolio?
                    </p>
                    <p className="text-sm text-gray-400">
                        This action cannot be undone. All investment data for this stock will be permanently deleted.
                    </p>

                    <div className="flex gap-3 pt-2">
                        <Button
                            variant="outline"
                            onClick={onCancel}
                            className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={onConfirm}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}