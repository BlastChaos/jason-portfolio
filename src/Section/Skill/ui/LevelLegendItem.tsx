"use client";

import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { LevelMeter } from "./LevelMeter";

type Props = { name: string; description: string; level: number };

// Opens on hover and keyboard focus (Radix), and on click so a tap works too.
export const LevelLegendItem: React.FC<Props> = ({ name, description, level }) => {
  const [open, setOpen] = useState(false);

  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="flex items-center gap-2 rounded-md px-1.5 py-1 cursor-help underline decoration-dotted decoration-muted-foreground underline-offset-4 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
      >
        <LevelMeter level={level} />
        <span className="text-base">{name}</span>
      </TooltipTrigger>
      <TooltipContent sideOffset={6} className="max-w-xs text-sm">
        {description}
      </TooltipContent>
    </Tooltip>
  );
};
