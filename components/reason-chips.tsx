import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { Reason } from "@/lib/risk-engine"

interface ReasonChipsProps {
  reasons: Reason[]
}

export function ReasonChips({ reasons }: ReasonChipsProps) {
  if (reasons.length === 0) {
    return <div className="text-sm text-muted-foreground">No risk indicators detected</div>
  }

  return (
    <TooltipProvider>
      <div className="flex flex-wrap gap-2">
        {reasons.map((reason) => (
          <Tooltip key={reason.code}>
            <TooltipTrigger asChild>
              <Badge variant="outline" className="cursor-help">
                {reason.label} (+{reason.points})
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-sm">Risk points: +{reason.points}</p>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
