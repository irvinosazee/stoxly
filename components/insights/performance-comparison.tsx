"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts"

const comparisonData = [
  { date: "Jan", portfolio: 100, sp500: 100 },
  { date: "Feb", portfolio: 106.7, sp500: 102.5 },
  { date: "Mar", portfolio: 103.3, sp500: 101.8 },
  { date: "Apr", portfolio: 115.6, sp500: 105.2 },
  { date: "May", portfolio: 122.2, sp500: 107.8 },
  { date: "Jun", portfolio: 130.0, sp500: 110.5 },
  { date: "Jul", portfolio: 137.8, sp500: 113.2 },
]

export function PerformanceComparison() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio vs S&P 500</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={comparisonData}>
            <XAxis
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-3 shadow-sm">
                      <div className="grid gap-2">
                        {payload.map((entry, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                            <span className="text-sm font-medium">{entry.name}:</span>
                            <span className="text-sm font-bold">{entry.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="portfolio"
              name="Your Portfolio"
              stroke="hsl(var(--accent))"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="sp500"
              name="S&P 500"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
