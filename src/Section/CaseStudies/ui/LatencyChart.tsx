"use client";

import type { Locale } from "@/dictionaries/dictionaries";
import { safetyCheckLatency } from "@/content/caseStudies";
import { cn } from "@/utilities/utils";
import { useDrawOnView } from "../utilities/useDrawOnView";

type Props = { lang: Locale; className?: string };

const max = Math.max(...safetyCheckLatency.map((group) => group.before));

const legend = {
  en: { before: "Before", after: "After" },
  fr: { before: "Avant", after: "Après" },
};

export function LatencyChart({ lang, className }: Props) {
  const { ref, drawn } = useDrawOnView<HTMLDivElement>();
  const format = (seconds: number) =>
    `${seconds.toLocaleString(lang === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: 1 })} s`;
  const words = legend[lang];

  return (
    <div
      ref={ref}
      role="img"
      aria-label={safetyCheckLatency
        .map((group) => `${group.label[lang]}: ${format(group.before)} → ${format(group.after)}`)
        .join(", ")}
      className={cn("flex flex-col gap-2 text-xs text-muted-foreground", className)}
    >
      <div className="flex justify-end gap-3">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-pink/35" />
          {words.before}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-pink" />
          {words.after}
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-1 gap-5">
        {safetyCheckLatency.map((group, groupIndex) => (
          <div key={group.label.en} className="flex min-h-0 flex-col gap-1.5">
            <div className="flex min-h-0 flex-1 items-end gap-1.5 tabular-nums">
              {[group.before, group.after].map((value, barIndex) => (
                <div
                  key={barIndex}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                >
                  <span
                    className={cn(
                      "transition-opacity duration-500 delay-500 motion-reduce:transition-none",
                      drawn ? "opacity-100" : "opacity-0 motion-reduce:opacity-100",
                      barIndex === 1 && "font-semibold text-foreground",
                    )}
                  >
                    {format(value)}
                  </span>
                  <div
                    className={cn(
                      "w-full rounded-t-md rounded-b-sm origin-bottom transition-transform duration-700 ease-out motion-reduce:transition-none",
                      barIndex === 0 ? "bg-pink/35" : "bg-pink",
                      drawn ? "scale-y-100" : "scale-y-0 motion-reduce:scale-y-100",
                    )}
                    style={{
                      height: `${(value / max) * 78}%`,
                      transitionDelay: `${(groupIndex * 2 + barIndex) * 90}ms`,
                    }}
                  />
                </div>
              ))}
            </div>
            <span className="text-center">{group.label[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
