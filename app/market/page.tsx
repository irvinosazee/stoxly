import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { MarketGrid } from "@/components/market/market-grid"
import { MarketSearch } from "@/components/market/market-search"

export default function MarketPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-balance">Market</h1>
              <p className="text-muted-foreground mt-1">
                Explore trending stocks and discover new investment opportunities.
              </p>
            </div>

            <MarketSearch />
            <MarketGrid />
          </div>
        </main>
      </div>
    </div>
  )
}
