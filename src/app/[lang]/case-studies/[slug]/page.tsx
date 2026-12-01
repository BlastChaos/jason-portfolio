import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, LOCALES, type Locale } from "@/dictionaries/dictionaries";
import { caseStudies } from "@/content/caseStudies";
import type { CaseStudyAccent, CaseStudyBlock } from "@/content/types";
import { SyncChart } from "@/Section/CaseStudies/ui/SyncChart";
import { CustomAnimation } from "@/Section/shared/ui/CustomAnimation";
import { cn } from "@/utilities/utils";

type Params = Promise<{ lang: Locale; slug: string }>;

const accentText: Record<CaseStudyAccent, string> = {
  amber: "text-amber",
  sky: "text-sky",
  pink: "text-pink",
  mint: "text-mint",
};

const published = caseStudies.filter((study) => study.content.en.sections);

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => published.map((study) => ({ lang, slug: study.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  const study = published.find((item) => item.slug === slug);
  if (!study) return {};
  const content = study.content[lang];
  return { title: `${content.title} | Jason Brutus`, description: content.summary };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  const study = published.find((item) => item.slug === slug);
  if (!study) notFound();

  const { caseStudies: labels } = await getDictionary(lang);
  const content = study.content[lang];

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-4 px-6">
          <Link href={`/${lang}#case-studies`} className="text-sm font-semibold hover:underline">
            ← {labels.back}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24">
        <CustomAnimation
          type="slideUpFadeIn"
          delay={0.2}
          duration={1}
          className="pt-16 pb-10 border-b"
        >
          <p className="text-sm text-muted-foreground">
            {study.companyName}, {study.year}
          </p>
          <h1 className="mt-3 font-display text-5xl md:text-7xl font-semibold leading-none text-balance">
            {content.title}
          </h1>
          <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span
              className={cn(
                "font-display text-5xl font-semibold leading-none",
                accentText[study.accent],
              )}
            >
              {content.metric}
            </span>
            <span className="text-muted-foreground">{content.metricLabel}</span>
          </p>
          <p className="mt-6 text-lg leading-relaxed">{content.summary}</p>
          {content.role && <p className="mt-3 text-muted-foreground">{content.role}</p>}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={labels.tools}>
            {study.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-secondary px-3 py-1 text-sm text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </CustomAnimation>

        {content.sections?.map((section) => (
          <CustomAnimation key={section.heading} type="slideUpFadeIn" delay={0.2} duration={1}>
            <section className="pt-12">
              <h2 className="font-display text-4xl font-semibold leading-none">
                {section.heading}
              </h2>
              <div className="mt-5 flex flex-col gap-5 text-[1.0625rem] leading-relaxed">
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} lang={lang} />
                ))}
              </div>
            </section>
          </CustomAnimation>
        ))}
      </main>
    </div>
  );
}

function Block({ block, lang }: { block: CaseStudyBlock; lang: Locale }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "list":
      return (
        <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-muted-foreground">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary">
              <tr>
                {block.head.map((cell, index) => (
                  <th
                    key={cell}
                    scope="col"
                    className={cn("px-4 py-3 font-semibold", index > 0 && "text-right")}
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t">
                  {row.map((cell, index) => (
                    <td
                      key={index}
                      className={cn("px-4 py-3", index > 0 && "text-right tabular-nums")}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "syncChart":
      return (
        <div className="h-64 rounded-xl border bg-sky/10 px-6 pt-6 pb-4">
          <SyncChart lang={lang} className="h-full" />
        </div>
      );
  }
}
