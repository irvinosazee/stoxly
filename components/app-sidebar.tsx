"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Briefcase, TrendingUp, BarChart3, Settings, Database } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Portfolio", href: "/portfolio", icon: Briefcase },
  { name: "Market", href: "/market", icon: TrendingUp },
  { name: "Insights", href: "/insights", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
]

const infoNavigation = [
  { name: "Data Source", href: "/alpha-vantage-info", icon: Database },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex md:flex-col md:w-64 border-r border-gray-800 bg-gray-900/80 backdrop-blur-sm">
      <div className="flex items-center gap-3 h-16 px-6 border-b border-gray-800">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
          <TrendingUp className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold text-white">Stoxly</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105"
                  : "text-gray-300 hover:bg-gray-800/50 hover:text-white hover:scale-102",
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-gray-400 group-hover:text-white")} />
              {item.name}
            </Link>
          )
        })}

        <div className="pt-6 mt-6 border-t border-gray-800">
          <div className="px-4 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Information
          </div>
          {infoNavigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                  isActive
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-105"
                    : "text-gray-400 hover:bg-gray-800/50 hover:text-white hover:scale-102",
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-gray-500 group-hover:text-white")} />
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}
