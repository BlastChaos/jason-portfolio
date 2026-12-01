"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import type { Tile } from "../utilities/heroTiles";
import type { Locale } from "@/dictionaries/dictionaries";
import { SyncChart } from "@/Section/CaseStudies/ui/SyncChart";
import { LatencyChart } from "@/Section/CaseStudies/ui/LatencyChart";

const ROWS = 4;
const PER_ROW = 7;
const DRIFT_SPEED = 0.00018;

export function GridMotion({ tiles, lang }: { tiles: Tile[]; lang: Locale }) {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const paused = useRef<boolean[]>(Array.from({ length: ROWS }, () => false));
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const offsets = Array.from({ length: ROWS }, () => 0);
    // Each row keeps its own clock so a paused row resumes where it stopped instead of jumping.
    const clocks = Array.from({ length: ROWS }, () => 0);
    let last = performance.now();
    let visible = true;
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (containerRef.current) observer.observe(containerRef.current);

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      const delta = time - last;
      last = time;
      if (!visible) return;
      rowRefs.current.forEach((row, index) => {
        if (!row || paused.current[index]) return;
        clocks[index] += delta;
        const direction = index % 2 === 0 ? 1 : -1;
        const drift = Math.sin(clocks[index] * DRIFT_SPEED + index) * 140;
        const target = direction * drift;
        offsets[index] += (target - offsets[index]) * 0.05;
        row.style.transform = `translate3d(${offsets[index]}px, 0, 0)`;
      });
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  // The same links are in the case-study cards, so the wall stays out of the keyboard and
  // screen-reader order instead of adding 28 duplicate stops.
  return (
    <div ref={containerRef} className={styles.gridMotion} aria-hidden="true">
      <div className={styles.gridTilt}>
        {Array.from({ length: ROWS }, (_, rowIndex) => (
          <div
            key={rowIndex}
            ref={(element) => {
              rowRefs.current[rowIndex] = element;
            }}
            className={styles.gridRow}
          >
            {Array.from({ length: PER_ROW }, (__, column) => {
              const tile = tiles[(rowIndex * PER_ROW + column * 3) % tiles.length];
              return (
                <a
                  key={column}
                  href={tile.href}
                  tabIndex={-1}
                  className={styles.gridTile}
                  // Only the hovered tile's row stops, so it can be clicked.
                  onMouseEnter={() => {
                    paused.current[rowIndex] = true;
                  }}
                  onMouseLeave={() => {
                    paused.current[rowIndex] = false;
                  }}
                >
                  {tile.kind === "image" ? (
                    <Image
                      src={tile.src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 40vw, 20vw"
                      // The top row is on screen at load; the rest can wait.
                      loading={rowIndex === 0 ? "eager" : "lazy"}
                      className={styles.gridImage}
                    />
                  ) : tile.kind === "chart" ? (
                    <div className={styles.gridChart}>
                      {tile.chart === "sync" ? (
                        <SyncChart lang={lang} className="h-full" />
                      ) : (
                        <LatencyChart lang={lang} className="h-full" />
                      )}
                    </div>
                  ) : (
                    <div
                      className={styles.gridPlaceholder}
                      style={{
                        background: `color-mix(in srgb, ${tile.tone} 45%, var(--surface-2))`,
                      }}
                    >
                      {tile.label}
                    </div>
                  )}
                  <span className={styles.tileLabel}>{tile.label}</span>
                </a>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
