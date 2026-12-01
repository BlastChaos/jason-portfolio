import type { ProjectInfo } from "../types";

export default {
  slug: "portfolio",
  bgColor: "#1a1b2e",
  type: "personal",
  tags: ["nextjs", "react", "typescript", "tailwind", "figma", "notion"],
  icons: ["/portfolio/redesign-2026.png"],
  projectLink: "https://www.jasonbrutus.ca",
  githubLink: "https://github.com/BlastChaos/jason-portfolio",
  from: new Date("2025-09-26"),
  roles: ["frontend"],
  content: {
    en: {
      title: "My Portfolio Website",
      shortDescription:
        "This site, redesigned in 2026: case studies with charts drawn from real production data, in English and French.",
    },
    fr: {
      title: "Mon Portfolio",
      shortDescription:
        "Ce site, refait en 2026 : des études de cas avec des graphiques tirés de vraies données de production, en français et en anglais.",
    },
  },
} satisfies ProjectInfo;
