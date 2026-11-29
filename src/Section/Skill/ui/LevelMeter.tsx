import { cn } from "@/utilities/utils";
import { LEVEL_COUNT } from "../utilities/proficency";

type Props = { level: number; className?: string };

export const LevelMeter: React.FC<Props> = ({ level, className }) => (
  <span className={cn("inline-flex h-4 items-end gap-[3px]", className)} aria-hidden="true">
    {Array.from({ length: LEVEL_COUNT }, (_, index) => (
      <span
        key={index}
        className={cn(
          "w-[4px] rounded-[1px]",
          index < level ? "bg-mint" : "bg-muted-foreground/30",
        )}
        style={{ height: `${((index + 1) / LEVEL_COUNT) * 100}%` }}
      />
    ))}
  </span>
);
