import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { DashboardOverview } from "@/components/dashboard/overview"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { TopMovers } from "@/components/dashboard/top-movers"

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-balance">Dashboard</h1>
              <p className="text-muted-foreground mt-1">Welcome back! Here's your portfolio overview.</p>
            </div>

            <DashboardOverview />

            <div className="grid gap-6 lg:grid-cols-7">
              <Card className="lg:col-span-4">
                <CardHeader>
                  <CardTitle>Portfolio Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <PortfolioChart />
                </CardContent>
              </Card>

              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <QuickActions />
                </CardContent>
              </Card>
            </div>

            <TopMovers />
          </div>
        </main>
      </div>
    </div>
  )
}
