import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { DashboardOverview } from "@/components/dashboard/overview"
import { PortfolioChart } from "@/components/dashboard/portfolio-chart"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { TopMovers } from "@/components/dashboard/top-movers"

export default function DashboardPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
          <div className="container mx-auto p-4 md:p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-white">Dashboard</h1>
              <p className="text-gray-400 text-lg">Welcome back! Here's your portfolio overview.</p>
            </div>

            <DashboardOverview />

            <div className="grid gap-8 lg:grid-cols-7">
              <Card className="lg:col-span-4 bg-gray-900/50 border-gray-800 backdrop-blur-sm">
                <CardHeader className="border-b border-gray-800">
                  <CardTitle className="text-white text-xl">Portfolio Performance</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <PortfolioChart />
                </CardContent>
              </Card>

              <Card className="lg:col-span-3 bg-gray-900/50 border-gray-800 backdrop-blur-sm">
                <CardHeader className="border-b border-gray-800">
                  <CardTitle className="text-white text-xl">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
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
