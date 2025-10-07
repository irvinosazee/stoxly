"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    // Enforce dark theme
    setTheme("dark")
  }, [setTheme])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="text-gray-300">
        <Moon className="h-5 w-5" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-gray-300 hover:text-white hover:bg-gray-800"
      disabled
    >
      <Moon className="h-5 w-5" />
      <span className="sr-only">Dark theme enabled</span>
    </Button>
  )
}
