"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Activity } from "lucide-react"
import { portfolioStocks, calculatePortfolioValue, calculateTotalGainLoss } from "@/lib/mock-data"

export function DashboardOverview() {
  const totalValue = calculatePortfolioValue(portfolioStocks)
  const { amount: gainLoss, percent: gainLossPercent } = calculateTotalGainLoss(portfolioStocks)
  const isPositive = gainLoss >= 0

  const stats = [
    {
      title: "Total Portfolio Value",
      value: `₦${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      iconColor: "text-primary",
      iconBg: "bg-primary/10",
    },
    {
      title: "Total Gain/Loss",
      value: `${isPositive ? "+" : ""}₦${Math.abs(gainLoss).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: `${isPositive ? "+" : ""}${gainLossPercent.toFixed(2)}%`,
      icon: isPositive ? TrendingUp : TrendingDown,
      iconColor: isPositive ? "text-accent" : "text-destructive",
      iconBg: isPositive ? "bg-accent/10" : "bg-destructive/10",
      changeColor: isPositive ? "text-accent" : "text-destructive",
    },
    {
      title: "Daily Change",
      value: "+₦1,234.56",
      change: "+2.1%",
      icon: Activity,
      iconColor: "text-accent",
      iconBg: "bg-accent/10",
      changeColor: "text-accent",
    },
    {
      title: "Total Stocks",
      value: portfolioStocks.length.toString(),
      icon: TrendingUp,
      iconColor: "text-primary",
      iconBg: "bg-primary/10",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                {stat.change && <p className={`text-sm font-medium ${stat.changeColor}`}>{stat.change}</p>}
              </div>
              <div className={`p-3 rounded-lg ${stat.iconBg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
