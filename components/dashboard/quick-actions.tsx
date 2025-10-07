import { Button } from "@/components/ui/button"
import { Plus, PieChart, ArrowUpDown, Download } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      label: "Add Stock",
      icon: Plus,
      variant: "default" as const,
      gradient: "from-blue-600 to-purple-600",
      hoverGradient: "hover:from-blue-700 hover:to-purple-700",
    },
    {
      label: "View Breakdown",
      icon: PieChart,
      variant: "outline" as const,
      gradient: "from-emerald-600 to-teal-600",
      hoverGradient: "hover:from-emerald-700 hover:to-teal-700",
    },
    {
      label: "Trade",
      icon: ArrowUpDown,
      variant: "outline" as const,
      gradient: "from-orange-600 to-red-600",
      hoverGradient: "hover:from-orange-700 hover:to-red-700",
    },
    {
      label: "Export Data",
      icon: Download,
      variant: "outline" as const,
      gradient: "from-indigo-600 to-blue-600",
      hoverGradient: "hover:from-indigo-700 hover:to-blue-700",
    },
  ]

  return (
    <div className="space-y-3">
      {actions.map((action, index) => (
        <Button
          key={index}
          variant={action.variant}
          className={`w-full justify-start gap-3 transition-all duration-200 ${action.variant === "default"
              ? `bg-gradient-to-r ${action.gradient} ${action.hoverGradient} text-white border-0 shadow-lg hover:shadow-xl hover:scale-105`
              : `border-gray-800 bg-gray-900/50 text-gray-300 hover:bg-gradient-to-r hover:${action.gradient} hover:text-white hover:border-transparent hover:shadow-lg hover:scale-105`
            }`}
          size="lg"
        >
          <action.icon className="w-5 h-5" />
          {action.label}
        </Button>
      ))}
    </div>
  )
}
