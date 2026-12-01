import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/dictionaries/dictionaries";
import type { CaseStudyAccent, CaseStudyInfo } from "@/content/types";
import { cn } from "@/utilities/utils";
import { SyncChart } from "./SyncChart";
import { LatencyChart } from "./LatencyChart";

// Full class names, so Tailwind can see them.
const accentClasses: Record<CaseStudyAccent, { text: string; media: string; border: string }> = {
  amber: { text: "text-amber", media: "bg-amber/15", border: "hover:border-amber" },
  sky: { text: "text-sky", media: "bg-sky/15", border: "hover:border-sky" },
  pink: { text: "text-pink", media: "bg-pink/15", border: "hover:border-pink" },
  mint: { text: "text-mint", media: "bg-mint/15", border: "hover:border-mint" },
};

type Props = {
  study: CaseStudyInfo;
  lang: Locale;
  labels: { read: string; comingSoon: string; tools: string };
};

export const CaseStudyCard: React.FC<Props> = ({ study, lang, labels }) => {
  const content = study.content[lang];
  const accent = accentClasses[study.accent];
  const hasPage = Boolean(content.sections);

  const body = (
    <>
      <div className={cn("relative aspect-[16/10] overflow-hidden", accent.media)}>
        <CardMedia study={study} lang={lang} accentText={accent.text} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="text-sm text-muted-foreground">
          {study.companyName}, {study.year}
        </p>
        <h3 className="text-xl font-bold leading-snug">{content.title}</h3>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className={cn("font-display text-4xl font-semibold leading-none", accent.text)}>
            {content.metric}
          </span>
          <span className="text-sm text-muted-foreground">{content.metricLabel}</span>
        </p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label={labels.tools}>
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p
          className={cn(
            "pt-3 text-sm font-semibold",
            hasPage ? accent.text : "text-muted-foreground",
          )}
        >
          {hasPage ? labels.read : labels.comingSoon}
        </p>
      </div>
    </>
  );

  const cardClass = cn(
    "flex h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground transition-[transform,border-color] duration-300",
    hasPage && cn("hover:-translate-y-1 motion-reduce:hover:translate-y-0", accent.border),
  );

  return hasPage ? (
    <Link href={`/${lang}/case-studies/${study.slug}`} className={cardClass}>
      {body}
    </Link>
  ) : (
    <article className={cardClass}>{body}</article>
  );
};

function CardMedia({
  study,
  lang,
  accentText,
}: {
  study: CaseStudyInfo;
  lang: Locale;
  accentText: string;
}) {
  const media = study.media;
  switch (media.kind) {
    case "syncChart":
      return <SyncChart lang={lang} className="absolute inset-x-7 top-6 bottom-4" />;
    case "latencyChart":
      return <LatencyChart lang={lang} className="absolute inset-x-7 top-5 bottom-4" />;
    case "phones":
      return (
        <div className="absolute inset-x-6 top-6 bottom-0 flex justify-center gap-4">
          {media.screens.map((src) => (
            <div
              key={src}
              className="relative w-[34%] overflow-hidden rounded-t-2xl border-[3px] border-b-0 border-border"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 768px) 30vw, 15vw"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      );
    case "image":
      return (
        <Image
          src={media.src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
        />
      );
    case "placeholder":
      return (
        <div
          className={cn(
            "absolute inset-0 grid place-content-center text-center font-display text-2xl",
            accentText,
          )}
        >
          {media.label[lang]}
        </div>
      );
  }
}
