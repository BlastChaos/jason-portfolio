import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { LevelLegendItem } from "./LevelLegendItem";
import { LevelMeter } from "./LevelMeter";
import { proficency, Proficency } from "../utilities/proficency";

type Props = {
  lang: Locale;
};
export const SkillType: React.FC<Props> = async (props: Props) => {
  const { skill } = await getDictionary(props.lang);
  const proficencyInfo: Record<Proficency, { name: string; description: string; level: number }> = {
    proficient: {
      name: skill.proficient,
      description: skill.proficientDescription,
      level: proficency.proficient.level,
    },
    intermediate: {
      name: skill.intermediate,
      description: skill.intermediateDescription,
      level: proficency.intermediate.level,
    },
    familiar: {
      name: skill.familiar,
      description: skill.familiarDescription,
      level: proficency.familiar.level,
    },
    learning: {
      name: skill.learning,
      description: skill.learningDescription,
      level: proficency.learning.level,
    },
  };

  const levels = Object.entries(proficencyInfo);

  return (
    <>
      {/* Desktop: hover, focus or click a level to read what it means */}
      <div className="hidden md:flex flex-row flex-wrap justify-center gap-3">
        {levels.map(([key, value]) => (
          <LevelLegendItem key={key} {...value} />
        ))}
      </div>
      {/* Phones can't hover, and small tap targets are worse than reading, so the meanings are shown */}
      <dl className="md:hidden flex flex-col gap-3 w-full">
        {levels.map(([key, value]) => (
          <div key={key} className="flex flex-col gap-0.5">
            <dt className="flex items-center gap-2 font-semibold">
              <LevelMeter level={value.level} />
              {value.name}
            </dt>
            <dd className="text-sm text-muted-foreground">{value.description}</dd>
          </div>
        ))}
      </dl>
    </>
  );
};
