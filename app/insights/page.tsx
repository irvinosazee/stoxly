import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { PerformanceComparison } from "@/components/insights/performance-comparison"
import { SectorBreakdown } from "@/components/insights/sector-breakdown"
import { RecentTransactions } from "@/components/insights/recent-transactions"
import { AIInsights } from "@/components/insights/ai-insights"

export default function InsightsPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-balance">Insights & Analytics</h1>
              <p className="text-muted-foreground mt-1">Deep dive into your portfolio performance and market trends.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <PerformanceComparison />
              <SectorBreakdown />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <RecentTransactions />
              <AIInsights />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
