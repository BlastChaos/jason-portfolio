import type { CaseStudyInfo } from "../types";

export default {
  slug: "ai-agent",
  accent: "pink",
  companyName: "Civalgo",
  year: 2026,
  tags: ["OpenAI Realtime", "Mastra", "MCP"],
  media: { kind: "placeholder", label: { en: "Voice agent clip", fr: "Extrait de l’agent vocal" } },
  content: {
    en: {
      title: "Building an AI agent that fills in daily job reports",
      metric: "4.8 s → 1.5 s",
      metricLabel: "reply time in long conversations",
      summary:
        "Foremen describe their day by voice or text and the agent fills in the report. What I built, what I measured, and the claims I took back after checking them.",
    },
    fr: {
      title: "Construire un agent IA qui remplit les rapports de chantier",
      metric: "4,8 s → 1,5 s",
      metricLabel: "de temps de réponse dans les longues conversations",
      summary:
        "Les contremaîtres décrivent leur journée à la voix ou par écrit, et l’agent remplit le rapport. Ce que j’ai construit, ce que j’ai mesuré, et les affirmations que j’ai retirées après vérification.",
    },
  },
} satisfies CaseStudyInfo;
