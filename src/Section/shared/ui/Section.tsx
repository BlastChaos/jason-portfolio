import { PropsWithChildren } from "react";
import { Typography } from "@/components/ui/typography";
import { CustomAnimation } from "./CustomAnimation";

type Props = {
  id: string;
  header?: {
    titleName: string;
    /** Shown in quotation marks. */
    quote?: string;
    /** A plain line under the title, for sections that explain rather than quote. */
    description?: string;
  };
  useSecondaryBgColor?: boolean;
  /** Edge to edge, without the page container, e.g. the hero. */
  fullBleed?: boolean;
};

export const Section: React.FC<PropsWithChildren<Props>> = (props: PropsWithChildren<Props>) => {
  return (
    <div className={props.useSecondaryBgColor ? "bg-secondary-background" : undefined}>
      <section
        id={props.id}
        className={
          props.fullBleed ? undefined : "container mx-auto px-8 lg:px-12 flex flex-col py-8"
        }
      >
        {props.header && (
          <div className={`flex justify-center items-center flex-col text-center gap-2 pb-16`}>
            <CustomAnimation type="slideUpFadeIn" delay={0.2} duration={0.8}>
              <Typography type={"h2"} text={props.header.titleName} />
            </CustomAnimation>
            <CustomAnimation type="slideUpFadeIn" delay={0.4} duration={0.8}>
              <Typography
                type={"lg"}
                className="text-muted-foreground"
                text={props.header.quote ? `“${props.header.quote}”` : props.header.description}
              />
            </CustomAnimation>
          </div>
        )}
        {props.children}
      </section>
    </div>
  );
};
