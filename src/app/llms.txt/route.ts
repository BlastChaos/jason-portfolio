import { getDictionary } from "@/dictionaries/dictionaries";
import { caseStudies } from "@/content/caseStudies";
import { work } from "@/content/work";
import { projects } from "@/content/projects";
import { projectLinkFor } from "@/content/projects/link";
import {
  DEVPOST_URL,
  EMAIL_ADDRESS,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/Section/ContactMe/utilities/contactInfo";

export const dynamic = "force-static";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.jasonbrutus.ca";

const year = (date: Date) => date.getUTCFullYear();

function yearRange(from: Date, to?: Date) {
  const end = to ? year(to) : "present";
  return year(from) === end ? `${end}` : `${year(from)}–${end}`;
}

export async function GET() {
  const { metadata } = await getDictionary("en");

  const workLines = work.flatMap((job) => {
    const { title, location, tasks } = job.content.en;
    const first = job.periods[0].from;
    const last = job.periods.at(-1)?.to;
    return [
      `### ${title}, ${job.companyName} (${yearRange(first, last)}, ${location})`,
      "",
      ...tasks.map((task) => `- ${task}`),
      "",
    ];
  });

  // Only case studies with a full write-up have a page to link to.
  const caseStudyLines = caseStudies.map((study) => {
    const { title, metric, metricLabel, summary, sections } = study.content.en;
    const heading = sections ? `[${title}](${BASE_URL}/en/case-studies/${study.slug})` : title;
    return `- ${heading} (${study.companyName}, ${study.year}): ${metric} ${metricLabel}. ${summary}`;
  });

  const projectLines = projects.map((project) => {
    const {
      content: { en },
      githubLink,
      from,
      to,
    } = project;
    const link = projectLinkFor(project, "en") ?? githubLink;
    const title = link ? `[${en.title}](${link})` : en.title;
    return `- ${title} (${yearRange(from, to)}): ${en.shortDescription}`;
  });

  const body = [
    "# Jason Brutus",
    "",
    `> ${metadata.description}`,
    "",
    `Portfolio in English at ${BASE_URL}/en and in French at ${BASE_URL}/fr.`,
    "",
    "## Contact",
    "",
    `- Email: ${EMAIL_ADDRESS}`,
    `- [LinkedIn](${LINKEDIN_URL})`,
    `- [GitHub](${GITHUB_URL})`,
    `- [Devpost](${DEVPOST_URL})`,
    "",
    "## Case studies",
    "",
    ...caseStudyLines,
    "",
    "## Experience",
    "",
    ...workLines,
    "## Projects",
    "",
    ...projectLines,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
