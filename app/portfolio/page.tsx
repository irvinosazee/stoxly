"use client"

import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { PortfolioTable } from "@/components/portfolio/portfolio-table"
import { PortfolioSummary } from "@/components/portfolio/portfolio-summary"
import { DataSourceInfo } from "@/components/ui/data-source-info"

export default function PortfolioPage() {
  const [currency, setCurrency] = useState<'USD' | 'NGN'>('USD')

  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
          <div className="container mx-auto p-4 md:p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-white">Portfolio</h1>
              <p className="text-gray-400 text-lg">Manage your stock holdings and track performance.</p>
            </div>

            <DataSourceInfo />
            <PortfolioSummary currency={currency} onCurrencyChange={setCurrency} />
            <PortfolioTable currency={currency} />
          </div>
        </main>
      </div>
    </div>
  )
}
