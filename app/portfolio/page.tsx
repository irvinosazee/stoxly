import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { PortfolioTable } from "@/components/portfolio/portfolio-table"
import { PortfolioSummary } from "@/components/portfolio/portfolio-summary"

export default function PortfolioPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-balance">Portfolio</h1>
              <p className="text-muted-foreground mt-1">Manage your stock holdings and track performance.</p>
            </div>

            <PortfolioSummary />
            <PortfolioTable />
          </div>
        </main>
      </div>
    </div>
  )
}
