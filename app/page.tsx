import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { TrendingUp, Briefcase, Plus } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <AppSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
          <div className="container mx-auto p-4 md:p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-white">Welcome to Stoxly</h1>
              <p className="text-gray-400 text-lg">Your simple stock tracking platform</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="w-6 h-6 text-blue-500" />
                    Browse Stocks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">
                    Explore all available stocks and find your next investment opportunity.
                  </p>
                  <Link href="/market">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      View Market
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Briefcase className="w-6 h-6 text-green-500" />
                    Your Portfolio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">
                    Track your invested stocks and monitor their performance over time.
                  </p>
                  <Link href="/portfolio">
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      View Portfolio
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-sm md:col-span-2 lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Plus className="w-6 h-6 text-purple-500" />
                    Quick Start
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">
                    New to Stoxly? Start by browsing stocks and adding them to your portfolio.
                  </p>
                  <div className="space-y-2">
                    <Link href="/market" className="block">
                      <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-gray-800">
                        1. Browse Market
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
