import type { CaseStudyInfo } from "../types";

export default {
  slug: "gecko",
  accent: "mint",
  companyName: "Civalgo",
  year: 2026,
  tags: ["Go", "Slack API", "GitLab", "Claude Code"],
  media: { kind: "placeholder", label: { en: "Gecko in Slack", fr: "Gecko dans Slack" } },
  content: {
    en: {
      title: "Replacing a paid tool with one I built in days",
      metric: "9 days",
      metricLabel: "from spec to the team using it",
      summary:
        "Our code-review bot kept breaking. I specced a replacement, built it with Claude Code, and the company is cancelling the paid tool in its favour.",
    },
    fr: {
      title: "Remplacer un outil payant par un outil bâti en quelques jours",
      metric: "9 jours",
      metricLabel: "de la spécification à son utilisation par l’équipe",
      summary:
        "Notre robot de revue de code tombait sans cesse en panne. J’ai spécifié un remplaçant, je l’ai construit avec Claude Code, et l’entreprise abandonne l’outil payant à son profit.",
    },
  },
} satisfies CaseStudyInfo;
