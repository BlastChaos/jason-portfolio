import type { Locale } from "@/dictionaries/dictionaries";
import type { Tag } from "@/Section/shared/utilities/tags";

export type Role = "fullstack" | "frontend" | "backend" | "mobile" | "devops" | "ai";

export type ProjectType = "school" | "work" | "personal";

type ProjectBase = {
  slug: string;
  tags: Tag[];
  icons: string[];
  githubLink?: string;
  /** One URL, or one per language when the site has both. */
  projectLink?: string | Record<Locale, string>;
  bgColor: string;
  from: Date;
  to?: Date;
  /** Roles this project is relevant to, used to rank it in tailored views. */
  roles: Role[];
  content: Record<
    Locale,
    {
      title: string;
      shortDescription: string;
    }
  >;
};

export type ProjectInfo = ProjectBase &
  ({ type: "work"; companyName: string } | { type: "personal" });

export type EmploymentType = "internship" | "partTime" | "fullTime";

export type WorkPeriod = {
  type: EmploymentType;
  from: Date;
  // Inclusive month, as on a CV: "Jan – Apr" includes April.
  to?: Date;
};

export type WorkInfo = {
  slug: string;
  companyName: string;
  logo: string;
  website: string;
  /** Chronological and non-overlapping. */
  periods: WorkPeriod[];
  techStack: Tag[];
  /** Roles this experience is relevant to, used to rank it in tailored views. */
  roles: Role[];
  content: Record<
    Locale,
    {
      title: string;
      shortDescription: string;
      location: string;
      tasks: string[];
    }
  >;
};

export type CaseStudyAccent = "amber" | "sky" | "pink" | "mint";

export type CaseStudyMedia =
  | { kind: "syncChart" }
  | { kind: "latencyChart" }
  | { kind: "phones"; screens: string[] }
  | { kind: "image"; src: string }
  // Until the real screenshot or clip exists, the card says what will go there.
  | { kind: "placeholder"; label: Record<Locale, string> };

export type CaseStudyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "syncChart" };

export type CaseStudySection = { heading: string; blocks: CaseStudyBlock[] };

export type CaseStudyInfo = {
  slug: string;
  accent: CaseStudyAccent;
  companyName: string;
  year: number;
  tags: string[];
  media: CaseStudyMedia;
  content: Record<
    Locale,
    {
      title: string;
      metric: string;
      metricLabel: string;
      summary: string;
      role?: string;
      /** The full write-up. Without it the card shows "coming soon" instead of linking. */
      sections?: CaseStudySection[];
    }
  >;
};
