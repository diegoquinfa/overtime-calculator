"use client";

import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/modules/ui/components/tooltip";

export function InfoTooltip({ content }: { content: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Info
            className="ml-1 inline-block h-3 w-3 cursor-help text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            strokeWidth={1.5}
          />
        }
      />
      <TooltipContent side="top" sideOffset={4}>
        {content}
      </TooltipContent>
    </Tooltip>
  );
}
