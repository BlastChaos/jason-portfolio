import type { CaseStudyInfo } from "../types";

export default {
  slug: "sync-errors",
  accent: "sky",
  companyName: "Civalgo",
  year: 2026,
  tags: ["React Native", "TanStack Query", "Node.js", "PostgreSQL", "PostHog"],
  media: { kind: "syncChart" },
  content: {
    en: {
      title: "Making sync errors 8 times rarer",
      metric: "2% → 0.24%",
      metricLabel: "of changes failed to sync, at the same load",
      summary:
        "Crews log their hours offline, and the app sends each change once there's signal. I ranked every failed send by how often it happened and fixed the biggest causes first.",
      role: "I was asked to reduce sync errors, then led the project that followed.",
      sections: [
        {
          heading: "The problem",
          blocks: [
            {
              type: "paragraph",
              text: "Logbook is the app construction crews use on site to punch in and log their day, often with no signal. Every change is saved on the phone first, then sent to the web platform the office uses for payroll and job costing.",
            },
            {
              type: "list",
              items: [
                "When a change fails to sync, the office is missing that worker's hours, so payroll and job costs are wrong.",
                "The worker doesn't notice: the change is saved on their phone, it just never leaves it.",
                "Support reported failures one at a time, so nobody could tell which were rare and which were most of the problem.",
              ],
            },
          ],
        },
        {
          heading: "How I picked what to fix",
          blocks: [
            {
              type: "paragraph",
              text: "I started from the error data instead of the bug reports: every failed change, grouped by cause and by how many people it hit. Two causes stood out.",
            },
            {
              type: "list",
              items: [
                "Duplicate past daily logs. Some users saw the same past report twice, and the copy pointed at a record that no longer existed, so every change to it failed forever. It caused more than 80% of the failed report creations that month. I fixed it and put the failure counts in the merge request, so reviewers could see the size of the win.",
                "No retries. Queued changes used the library's default of zero retries, so one dropped connection on a job site stranded the change for good, along with everything added to that report afterwards. I added retries on network failures.",
              ],
            },
          ],
        },
        {
          heading: "Results",
          blocks: [
            { type: "syncChart" },
            {
              type: "paragraph",
              text: "Both fixes shipped at the end of July. The share of changes that failed to sync went from 2.00% in June to 0.24% in November, and the number of people who hit a sync error in a month fell by 82%. Traffic stayed at about the same level the whole time, so this is a real drop, not a quieter app.",
            },
            {
              type: "paragraph",
              text: "The October bump came from one user. A report that never got created on the server kept failing, and so did every attempt to delete it: failed deletions went from 184 in September to 282 in October. Once that cascade was fixed, they fell to 33 in November.",
            },
            {
              type: "table",
              head: ["Cause", "June", "November"],
              rows: [
                ["Report pointing at a deleted record (duplicate logs)", "433", "2"],
                ["Network failures with no retry", "519", "12"],
                ["Failures cascading from a report that never got created", "865", "119"],
              ],
            },
          ],
        },
        {
          heading: "What's still broken",
          blocks: [
            {
              type: "paragraph",
              text: "The errors I removed happened on the phone. A second kind didn't move: about 10% of reports are still rejected by the platform's business rules, mostly because the office already approved the day, or because of how day and night shifts are split.",
            },
            {
              type: "list",
              items: [
                "I built the fix for the first one: automatic sync, so a report appears in the office as it's being filled in instead of at the end of the day. It's live for our own team and goes to customers once the shift change below ships.",
                "The day/night rule belongs to another team. They built a change in November that isn't released yet, and my side of it is ready behind the same flag.",
              ],
            },
          ],
        },
        {
          heading: "What I'd do differently",
          blocks: [
            {
              type: "list",
              items: [
                "Announce the win. The numbers moved in August and I never said so outside the team. I now post a before and after the week a fix lands.",
                "Flag cross-team blockers in the plan. The day/night dependency was known a year earlier; I found it in the error data instead of in the project plan.",
                "Check claims before quoting them. An early 'sync rate jumped to 96%' turned out to be a reporting artifact. Every number on this page comes from the raw events.",
              ],
            },
          ],
        },
      ],
    },
    fr: {
      title: "Rendre les erreurs de synchronisation 8 fois plus rares",
      metric: "2 % → 0,24 %",
      metricLabel: "des changements échouaient, à charge égale",
      summary:
        "Les équipes consignent leurs heures hors ligne, et l’application envoie chaque changement dès qu’il y a du réseau. J’ai classé chaque échec par fréquence et corrigé d’abord les causes principales.",
      role: "On m’a demandé de réduire les erreurs de synchronisation, puis j’ai dirigé le projet qui a suivi.",
      sections: [
        {
          heading: "Le problème",
          blocks: [
            {
              type: "paragraph",
              text: "Logbook est l’application que les équipes de chantier utilisent pour pointer et consigner leur journée, souvent sans réseau. Chaque changement est d’abord enregistré sur le téléphone, puis envoyé à la plateforme web que le bureau utilise pour la paie et le suivi des coûts.",
            },
            {
              type: "list",
              items: [
                "Quand un changement ne se synchronise pas, le bureau n’a pas les heures de ce travailleur : la paie et les coûts du chantier sont faux.",
                "Le travailleur ne s’en rend pas compte : le changement est enregistré sur son téléphone, il n’en sort simplement jamais.",
                "Le soutien signalait les échecs un à un, donc personne ne savait lesquels étaient rares et lesquels formaient l’essentiel du problème.",
              ],
            },
          ],
        },
        {
          heading: "Comment j’ai choisi quoi corriger",
          blocks: [
            {
              type: "paragraph",
              text: "Je suis parti des données d’erreurs plutôt que des signalements : chaque changement échoué, regroupé par cause et par nombre de personnes touchées. Deux causes ressortaient.",
            },
            {
              type: "list",
              items: [
                "Des rapports passés en double. Certains utilisateurs voyaient le même rapport deux fois, et la copie pointait vers un enregistrement qui n’existait plus : chaque changement échouait pour toujours. Cette cause représentait plus de 80 % des créations de rapports échouées ce mois-là. Je l’ai corrigée en joignant les chiffres d’échecs à la demande de fusion, pour que les réviseurs voient l’ampleur du gain.",
                "Aucune nouvelle tentative. Les changements en file utilisaient la valeur par défaut de la bibliothèque, zéro nouvelle tentative : une seule coupure de réseau sur un chantier bloquait le changement pour de bon, avec tout ce qui était ajouté au rapport ensuite. J’ai ajouté des nouvelles tentatives en cas d’échec réseau.",
              ],
            },
          ],
        },
        {
          heading: "Résultats",
          blocks: [
            { type: "syncChart" },
            {
              type: "paragraph",
              text: "Les deux correctifs sont sortis fin juillet. La part des changements qui échouaient est passée de 2,00 % en juin à 0,24 % en novembre, et le nombre de personnes touchées par une erreur dans le mois a baissé de 82 %. Le trafic est resté à peu près au même niveau tout du long : c’est une vraie baisse, pas une application plus tranquille.",
            },
            {
              type: "paragraph",
              text: "La hausse d’octobre venait d’un seul utilisateur. Un rapport jamais créé sur le serveur échouait sans cesse, tout comme chaque tentative de le supprimer : les suppressions échouées sont passées de 184 en septembre à 282 en octobre. Une fois cette cascade corrigée, elles sont tombées à 33 en novembre.",
            },
            {
              type: "table",
              head: ["Cause", "Juin", "Novembre"],
              rows: [
                ["Rapport pointant vers un enregistrement supprimé (doublons)", "433", "2"],
                ["Échecs réseau sans nouvelle tentative", "519", "12"],
                ["Échecs en cascade après un rapport jamais créé", "865", "119"],
              ],
            },
          ],
        },
        {
          heading: "Ce qui reste à régler",
          blocks: [
            {
              type: "paragraph",
              text: "Les erreurs que j’ai éliminées se produisaient sur le téléphone. Un deuxième type n’a pas bougé : environ 10 % des rapports sont encore refusés par les règles de la plateforme, surtout parce que le bureau a déjà approuvé la journée, ou à cause de la séparation entre quarts de jour et de nuit.",
            },
            {
              type: "list",
              items: [
                "J’ai construit le correctif du premier cas : la synchronisation automatique, pour qu’un rapport apparaisse au bureau pendant qu’il est rempli plutôt qu’en fin de journée. Elle est active pour notre équipe et ira chez les clients dès que le changement de quarts ci-dessous sortira.",
                "La règle jour/nuit appartient à une autre équipe. Elle a construit en novembre un changement qui n’est pas encore sorti, et ma partie est prête derrière le même interrupteur.",
              ],
            },
          ],
        },
        {
          heading: "Ce que je ferais autrement",
          blocks: [
            {
              type: "list",
              items: [
                "Annoncer la victoire. Les chiffres ont bougé en août et je ne l’ai jamais dit hors de l’équipe. Je publie maintenant un avant/après la semaine où un correctif sort.",
                "Signaler les dépendances entre équipes dans le plan. La dépendance jour/nuit était connue un an plus tôt; je l’ai découverte dans les données d’erreurs plutôt que dans le plan du projet.",
                "Vérifier un chiffre avant de le citer. Un premier « taux de synchronisation à 96 % » s’est révélé être un artefact de rapport. Chaque chiffre de cette page vient des événements bruts.",
              ],
            },
          ],
        },
      ],
    },
  },
} satisfies CaseStudyInfo;
