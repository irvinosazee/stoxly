import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

export function AIInsights() {
  const insights = [
    {
      title: "Portfolio Diversification",
      description:
        "Your portfolio is heavily weighted towards technology (65%). Consider diversifying into other sectors to reduce risk.",
      type: "warning" as const,
    },
    {
      title: "Strong Performance",
      description: "Your portfolio has outperformed the S&P 500 by 24.6% over the past 7 months. Great job!",
      type: "positive" as const,
    },
    {
      title: "Rebalancing Opportunity",
      description:
        "NVDA has grown to represent 28% of your portfolio. Consider taking some profits to maintain balance.",
      type: "info" as const,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-warning" />
          AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${
                insight.type === "warning"
                  ? "bg-warning/5 border-warning/20"
                  : insight.type === "positive"
                    ? "bg-accent/5 border-accent/20"
                    : "bg-primary/5 border-primary/20"
              }`}
            >
              <p className="font-semibold mb-1">{insight.title}</p>
              <p className="text-sm text-muted-foreground">{insight.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
