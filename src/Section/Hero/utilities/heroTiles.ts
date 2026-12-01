import type { Locale } from "@/dictionaries/dictionaries";

export type Tile = { label: string; href: string } & (
  | { kind: "image"; src: string }
  | { kind: "chart"; chart: "sync" | "latency" }
  // Stands in for a screenshot that doesn't exist yet; remove each one as the real image lands.
  | { kind: "placeholder"; tone: string }
);

const caseStudy = (lang: Locale, slug: string) => `/${lang}/case-studies/${slug}`;

export function getHeroTiles(lang: Locale): Tile[] {
  const fr = lang === "fr";
  return [
    {
      kind: "image",
      src: "/civalgo/logbook-offline-hours.png",
      label: "Logbook",
      href: caseStudy(lang, "sync-errors"),
    },
    { kind: "chart", chart: "latency", label: fr ? "Agent IA" : "AI agent", href: "#case-studies" },
    { kind: "image", src: "/civalgo/logbook_page.png", label: "Logbook", href: "#work" },
    {
      kind: "image",
      src: "/planifiscale/client-list.png",
      label: "Planifiscale",
      href: "#projects",
    },
    { kind: "image", src: "/civalgo/gecko-feed.png", label: "Gecko", href: "#case-studies" },
    {
      kind: "image",
      src: "/civalgo/gantt.png",
      label: fr ? "Diagramme de Gantt" : "Gantt chart",
      href: "#work",
    },
    {
      kind: "image",
      src: "/portfolio/redesign-2026.png",
      label: fr ? "Ce portfolio" : "This portfolio",
      href: "#projects",
    },
    {
      kind: "chart",
      chart: "sync",
      label: fr ? "Synchronisation" : "Sync errors",
      href: caseStudy(lang, "sync-errors"),
    },
    {
      kind: "image",
      src: "/civalgo/logbook-new-entry.png",
      label: fr ? "Base de données mobile" : "Mobile database",
      href: "#case-studies",
    },
    { kind: "image", src: "/threepiece/icon.png", label: "ThreePiece", href: "#projects" },
    { kind: "placeholder", tone: "var(--amber)", label: "FlyerAlerte", href: "#projects" },
    { kind: "image", src: "/chess/icon.png", label: "Chess AI", href: "#projects" },
    { kind: "placeholder", tone: "var(--muted-foreground)", label: "Homelab", href: "#projects" },
    { kind: "image", src: "/me.jpeg", label: fr ? "À propos" : "About me", href: "#about" },
    {
      kind: "image",
      src: "/civalgo/mcp-claude.png",
      label: fr ? "Civalgo dans Claude" : "Civalgo in Claude",
      href: "#case-studies",
    },
  ];
}
