import { Card } from "@/components/ui/card";
import { Locale } from "@/dictionaries/dictionaries";
import { Typography } from "@/components/ui/typography";
import { Skill } from "../utilities/skillsInfo";
import { proficency } from "../utilities/proficency";
import { LevelMeter } from "./LevelMeter";

type Props = {
  skill: Skill;
  lang: Locale;
  /** The level's name, read by screen readers in place of the meter. */
  levelName: string;
};

export const SkillCard: React.FC<Props> = (props: Props) => {
  return (
    <Card
      animationType="scale"
      className="flex flex-row items-center gap-3 p-3.5 border border-border/50 hover:shadow-md transition-all duration-300 bg-card"
    >
      <div className="p-2 rounded-md shrink-0 flex items-center justify-center bg-secondary">
        <LevelMeter level={proficency[props.skill.proficiency].level} />
      </div>
      <div className="flex flex-col min-w-0">
        <Typography
          type={"md"}
          text={props.skill.name[props.lang]}
          className="font-semibold truncate leading-tight"
        />
        <span className="sr-only">{props.levelName}</span>
      </div>
    </Card>
  );
};
