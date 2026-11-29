import type { Locale } from "@/dictionaries/dictionaries";

export type Tile = { label: string; href: string } & (
  | { kind: "image"; src: string }
  // Stands in for a screenshot that doesn't exist yet; remove each one as the real image lands.
  | { kind: "placeholder"; tone: string }
);

const caseStudy = (lang: Locale, slug: string) => `/${lang}/case-studies/${slug}`;

export function getHeroTiles(lang: Locale): Tile[] {
  const fr = lang === "fr";
  return [
    {
      kind: "image",
      src: "/civalgo/home.png",
      label: "Logbook",
      href: caseStudy(lang, "sync-errors"),
    },
    {
      kind: "placeholder",
      tone: "var(--pink)",
      label: fr ? "Agent vocal" : "Voice agent",
      href: "#case-studies",
    },
    { kind: "image", src: "/civalgo/logbook_page.png", label: "Logbook", href: "#work" },
    {
      kind: "image",
      src: "/planifiscale/client-list.png",
      label: "Planifiscale",
      href: "#projects",
    },
    { kind: "placeholder", tone: "var(--mint)", label: "Gecko", href: "#case-studies" },
    { kind: "image", src: "/civalgo/map.png", label: "Logbook", href: "#work" },
    {
      kind: "image",
      src: "/portfolio/snapshot.png",
      label: fr ? "Ce portfolio" : "This portfolio",
      href: "#projects",
    },
    {
      kind: "placeholder",
      tone: "var(--sky)",
      label: fr ? "Synchronisation" : "Sync errors",
      href: caseStudy(lang, "sync-errors"),
    },
    {
      kind: "image",
      src: "/civalgo/task.png",
      label: fr ? "Base de données mobile" : "Mobile database",
      href: "#case-studies",
    },
    { kind: "image", src: "/threepiece/icon.png", label: "ThreePiece", href: "#projects" },
    { kind: "placeholder", tone: "var(--amber)", label: "FlyerAlerte", href: "#projects" },
    { kind: "image", src: "/civalgo/employees.png", label: "Logbook", href: "#work" },
    { kind: "image", src: "/chess/icon.png", label: "Chess AI", href: "#projects" },
    { kind: "placeholder", tone: "var(--muted-foreground)", label: "Homelab", href: "#projects" },
    { kind: "image", src: "/me.jpeg", label: fr ? "À propos" : "About me", href: "#about" },
    {
      kind: "placeholder",
      tone: "var(--pink)",
      label: fr ? "MCP dans Claude Code" : "MCP in Claude Code",
      href: "#case-studies",
    },
  ];
}
