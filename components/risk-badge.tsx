import { cn } from "@/lib/utils"
import { Shield, AlertTriangle, AlertCircle } from "lucide-react"

interface RiskBadgeProps {
  band: "LOW" | "MEDIUM" | "HIGH"
  score: number
  className?: string
}

export function RiskBadge({ band, score, className }: RiskBadgeProps) {
  const config = {
    LOW: {
      color:
        "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
      icon: Shield,
      label: "Low Risk",
    },
    MEDIUM: {
      color:
        "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
      icon: AlertTriangle,
      label: "Medium Risk",
    },
    HIGH: {
      color: "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
      icon: AlertCircle,
      label: "High Risk",
    },
  }

  const { color, icon: Icon, label } = config[band]

  return (
    <div className={cn("inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-semibold", color, className)}>
      <Icon className="h-5 w-5" />
      <span>{label}</span>
      <span className="ml-1">({score}/100)</span>
    </div>
  )
}
