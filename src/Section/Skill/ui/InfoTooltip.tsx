"use client";

import { Icons } from "@/components/ui/icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Typography } from "@/components/ui/typography";

import { useState } from "react";
import { LevelMeter } from "./LevelMeter";

type Props = {
  label: string;
  info: {
    name: string;
    level: number;
    description: string;
  }[];
};
export const InfoTooltip: React.FC<Props> = (props: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Tooltip open={isOpen} onOpenChange={setIsOpen}>
      <TooltipTrigger aria-label={props.label} onClick={() => setIsOpen((open) => !open)}>
        <Icons iconType={"info"} size={"md"} />
      </TooltipTrigger>
      <TooltipContent className="max-w-[80vw] break-normal">
        <div className="flex-col gap-2 flex flex-wrap">
          {props.info.map((info) => (
            <div
              key={`tooltip-${info.name}`}
              className="text-center flex flex-row items-center gap-2 text-wrap"
            >
              <LevelMeter level={info.level} className="shrink-0" />
              <div>
                <Typography type={"sm"} text={info.name} />
                {": "}
                <Typography type={"sm"} text={info.description} />
              </div>
            </div>
          ))}
        </div>
      </TooltipContent>
    </Tooltip>
  );
};
