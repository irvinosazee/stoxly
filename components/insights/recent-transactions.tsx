"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { recentTransactions } from "@/lib/mock-data"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${transaction.type === "buy" ? "bg-accent/10" : "bg-destructive/10"}`}>
                  {transaction.type === "buy" ? (
                    <ArrowDownRight className="w-4 h-4 text-accent" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-destructive" />
                  )}
                </div>
                <div>
                  <p className="font-semibold">{transaction.symbol}</p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.shares} shares @ ${transaction.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={transaction.type === "buy" ? "default" : "secondary"}>
                  {transaction.type.toUpperCase()}
                </Badge>
                <p className="text-sm text-muted-foreground mt-1">{transaction.date}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
