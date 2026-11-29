import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { caseStudies } from "@/content/caseStudies";
import { CustomAnimation } from "@/Section/shared/ui/CustomAnimation";
import { CaseStudyCard } from "./CaseStudyCard";

type Props = { lang: Locale };

export const CaseStudies: React.FC<Props> = async ({ lang }) => {
  const { caseStudies: labels } = await getDictionary(lang);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {caseStudies.map((study, index) => (
        // Each card watches its own position, so the ones below the fold wait until they're reached.
        <CustomAnimation
          key={study.slug}
          type="slideUpFadeIn"
          delay={(index % 2) * 0.5}
          duration={1}
          className="grid"
        >
          <CaseStudyCard study={study} lang={lang} labels={labels} />
        </CustomAnimation>
      ))}
    </div>
  );
};
