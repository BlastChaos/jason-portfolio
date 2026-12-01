import type { CaseStudyInfo } from "../types";

export default {
  slug: "mobile-database",
  accent: "amber",
  companyName: "Civalgo",
  year: 2026,
  tags: ["Expo", "SQLite", "Drizzle"],
  media: {
    kind: "phones",
    screens: ["/civalgo/logbook-offline-hours.png", "/civalgo/logbook-new-entry.png"],
  },
  content: {
    en: {
      title: "Replacing the mobile app's database without users noticing",
      metric: "81% in 1 week",
      metricLabel: "of weekly users moved, with no drop in usage",
      summary:
        "The offline database was blocking the Expo upgrades iOS releases depended on. I replaced it in a 299-file change and moved the whole fleet over in a week.",
    },
    fr: {
      title:
        "Remplacer la base de données de l’application mobile sans que personne ne le remarque",
      metric: "81 % en 1 semaine",
      metricLabel: "des utilisateurs hebdomadaires migrés, sans baisse d’utilisation",
      summary:
        "La base de données hors ligne bloquait les mises à jour d’Expo dont dépendaient les publications iOS. Je l’ai remplacée en un changement de 299 fichiers et migré toute la flotte en une semaine.",
    },
  },
} satisfies CaseStudyInfo;
