import { Typography } from "@/components/ui/typography";
import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { InfoTooltip } from "./InfoTooltip";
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

  return (
    <div className="relative flex md:flex-row flex-col gap-4">
      <div className="md:hidden flex justify-center">
        <InfoTooltip label={skill.levelsInfo} info={Object.values(proficencyInfo)} />
      </div>
      {Object.entries(proficencyInfo).map(([key, value]) => (
        <div key={key} className="flex flex-row gap-1 items-center">
          <LevelMeter level={value.level} className="mr-1" />
          <Typography type={"md"} text={value.name} />
        </div>
      ))}
      <div className="md:flex hidden items-center">
        <InfoTooltip label={skill.levelsInfo} info={Object.values(proficencyInfo)} />
      </div>
    </div>
  );
};
