import type { WorkInfo } from "../types";

export default {
  slug: "civalgo",
  companyName: "Civalgo",
  website: "https://www.civalgo.com/",
  logo: "/civalgo/logo.png",
  techStack: [
    "react",
    "nextjs",
    "typescript",
    "reactNative",
    "expo",
    "nodejs",
    "graphql",
    "supabase",
    "postgres",
    "notion",
    "sqlite",
    "tailwind",
    "docker",
    "gitlab",
    "openai",
    "auth0",
    "jest",
  ],
  periods: [
    {
      type: "internship",
      from: new Date("2023-09-01"),
      to: new Date("2023-12-01"),
    },
    {
      type: "partTime",
      from: new Date("2024-01-01"),
      to: new Date("2024-06-01"),
    },
    { type: "fullTime", from: new Date("2024-07-01") },
  ],
  roles: ["fullstack", "frontend", "backend", "mobile"],
  content: {
    en: {
      title: "Full Stack Developer",
      location: "Montreal, QC",
      shortDescription:
        "Real-time job costing platform for heavy civil contractors. I build the React web platform, the React Native field app and the AI agent behind them.",
      tasks: [
        "Got customers who were stuck for 5+ minutes on the loading screen back into the mobile app by moving the server sync into one SQL query and syncing only their company's data, then prototyped the React Query approach the team used to cut startup to seconds",
        "Replaced the mobile app's offline database (WatermelonDB → SQLite with Drizzle), which unblocked the Expo upgrades iOS releases depended on; 81% of weekly users were on it within a week, with no drop in usage",
        "Made updates sent from the field app fail 8 times less often (2% → 0.24%) at the same load, by ranking sync errors by impact and fixing the biggest causes first",
        "Lead the company's AI assistant, which fills in daily job reports by voice or text and is now in early access with customers, and opened its tools to Claude Code and Cursor through Civalgo's first MCP server",
        "Made the safety check that runs before every AI assistant reply 3 times faster on long conversations (10.7 s → 3.4 s for the slowest 10%) by checking only the newest message, and replaced a token limiter with prompt caching, raising the cache hit rate from 31% to 75%",
        "Brought the mobile app back for customers 29 minutes into a critical outage with a remote update that skipped app store review, and fixed the slow database query behind another outage (27 s → under 1 s) the same day",
        "Cut the time to release from 5 to 2 business days by giving reviewers a test build of every change that they could open on their own phone",
        "Wrote the setup script that gets a new developer working in 30 minutes instead of 4 days; I mentor interns and help interview new ones",
      ],
    },
    fr: {
      title: "Développeur Full Stack",
      location: "Montréal, QC",
      shortDescription:
        "Plateforme de suivi des coûts en temps réel pour les entrepreneurs en génie civil. Je développe la plateforme web React, l’application terrain React Native et l’agent IA qui les relie.",
      tasks: [
        "Permis aux clients bloqués plus de 5 minutes sur l’écran de chargement de retrouver l’application mobile, en regroupant la synchronisation serveur en une seule requête SQL et en ne synchronisant que les données de leur entreprise, puis prototypé l’approche React Query que l’équipe a adoptée pour ramener le démarrage à quelques secondes",
        "Remplacé la base de données hors ligne de l’application mobile (WatermelonDB → SQLite avec Drizzle), ce qui a débloqué les mises à jour d’Expo dont dépendaient les publications iOS; 81 % des utilisateurs hebdomadaires l’utilisaient en une semaine, sans baisse d’utilisation",
        "Rendu les mises à jour envoyées depuis l’application terrain 8 fois moins susceptibles d’échouer (2 % → 0,24 %) à charge égale, en classant les erreurs de synchronisation par impact et en corrigeant d’abord les causes principales",
        "Je dirige l’assistant IA de l’entreprise, qui remplit les rapports de chantier quotidiens par la voix ou par texte et qui est maintenant en accès anticipé chez des clients, et j’ai ouvert ses outils à Claude Code et Cursor grâce au premier serveur MCP de Civalgo",
        "Rendu la vérification de sécurité exécutée avant chaque réponse de l’assistant IA 3 fois plus rapide dans les longues conversations (10,7 s → 3,4 s pour les 10 % de réponses les plus lentes) en ne vérifiant que le dernier message, et remplacé un limiteur de jetons par la mise en cache des requêtes, faisant passer le taux de succès du cache de 31 % à 75 %",
        "Rétabli l’application mobile pour les clients 29 minutes après le début d’une panne critique grâce à une mise à jour à distance, sans passer par les magasins d’applications, et corrigé la même journée la requête lente à l’origine d’une autre panne (27 s → moins d’une seconde)",
        "Réduit le délai de publication de 5 à 2 jours ouvrables en donnant aux réviseurs une version de test de chaque changement, à ouvrir directement sur leur téléphone",
        "Écrit le script d’installation qui permet à un nouveau développeur d’être opérationnel en 30 minutes au lieu de 4 jours; j’encadre les stagiaires et participe à leurs entrevues d’embauche",
      ],
    },
  },
} satisfies WorkInfo;
