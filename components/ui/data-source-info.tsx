"use client"

import { Info, Zap, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface DataSourceInfoProps {
    className?: string
}

export function DataSourceInfo({ className }: DataSourceInfoProps) {
    return (
        <Card className={`bg-blue-900/10 border-blue-800/50 ${className || ''}`}>
            <CardContent className="p-3">
                <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-blue-400 flex-shrink-0" />
                    <div className="flex items-center gap-4 text-xs text-blue-200">
                        <div className="flex items-center gap-1">
                            <Zap className="w-3 h-3 text-green-400" />
                            <span>Live data</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-yellow-400" />
                            <span>Demo data (when API limits reached)</span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}