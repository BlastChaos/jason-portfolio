"use client";

import type { Locale } from "@/dictionaries/dictionaries";
import { syncErrorRate } from "@/content/caseStudies";
import { cn } from "@/utilities/utils";
import { useDrawOnView } from "../utilities/useDrawOnView";

type Props = { lang: Locale; className?: string };

const max = Math.max(...syncErrorRate.map((point) => point.rate));

export function SyncChart({ lang, className }: Props) {
  const { ref, drawn } = useDrawOnView<HTMLDivElement>();
  const format = (rate: number) =>
    `${rate.toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", { minimumFractionDigits: 2 })}${lang === "fr" ? " %" : "%"}`;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={syncErrorRate
        .map((point) => `${point.month[lang]} 2026: ${format(point.rate)}`)
        .join(", ")}
      className={cn("grid grid-cols-6 grid-rows-1 items-end gap-3", className)}
    >
      {syncErrorRate.map((point, index) => {
        const last = index === syncErrorRate.length - 1;
        return (
          <div
            key={point.month.en}
            className="flex flex-col items-center justify-end gap-1.5 h-full text-xs text-muted-foreground tabular-nums"
          >
            <span
              className={cn(
                "transition-opacity duration-500 delay-500 motion-reduce:transition-none",
                drawn ? "opacity-100" : "opacity-0 motion-reduce:opacity-100",
              )}
            >
              {format(point.rate)}
            </span>
            <div
              className={cn(
                "w-full rounded-t-md rounded-b-sm origin-bottom transition-transform duration-700 ease-out motion-reduce:transition-none",
                last ? "bg-sky" : "bg-sky/35",
                drawn ? "scale-y-100" : "scale-y-0 motion-reduce:scale-y-100",
              )}
              style={{ height: `${(point.rate / max) * 72}%`, transitionDelay: `${index * 90}ms` }}
            />
            <span>{point.month[lang]}</span>
          </div>
        );
      })}
    </div>
  );
}
