import { Button } from "@/components/ui/button"
import { Plus, PieChart, ArrowUpDown, Download } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      label: "Add Stock",
      icon: Plus,
      variant: "default" as const,
    },
    {
      label: "View Breakdown",
      icon: PieChart,
      variant: "outline" as const,
    },
    {
      label: "Trade",
      icon: ArrowUpDown,
      variant: "outline" as const,
    },
    {
      label: "Export Data",
      icon: Download,
      variant: "outline" as const,
    },
  ]

  return (
    <div className="space-y-3">
      {actions.map((action, index) => (
        <Button key={index} variant={action.variant} className="w-full justify-start gap-3" size="lg">
          <action.icon className="w-5 h-5" />
          {action.label}
        </Button>
      ))}
    </div>
  )
}
