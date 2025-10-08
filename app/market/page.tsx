import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { MarketGrid } from "@/components/market/market-grid"
import { MarketSearch } from "@/components/market/market-search"

export default function MarketPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
          <div className="container mx-auto p-4 md:p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-white">Market</h1>
              <p className="text-gray-400 text-lg">
                Browse available stocks and start tracking your favorites.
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
