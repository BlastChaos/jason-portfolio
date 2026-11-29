import { Typography } from "@/components/ui/typography";
import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { Typewriter } from "./Typewriter";
import { TextIconButton } from "@/components/ui/button";
import { Contact } from "./Contact";
import Link from "next/link";
import { EMAIL_URL } from "@/Section/ContactMe/utilities/contactInfo";
import { CustomAnimation } from "@/Section/shared/ui/CustomAnimation";
import { DownloadResume } from "@/Section/Menu/ui/DownloadResume";
import { GridMotion } from "./GridMotion";
import { getHeroTiles } from "../utilities/heroTiles";
import styles from "./Hero.module.css";

type Props = {
  lang: Locale;
};
export const Hero: React.FC<Props> = async (props: Props) => {
  const { hero, menu } = await getDictionary(props.lang);

  return (
    <div className={styles.hero}>
      <GridMotion tiles={getHeroTiles(props.lang)} />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.shield} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={`${styles.text} flex flex-col gap-4`}>
          <CustomAnimation type="slideUpFadeIn" delay={0.2} duration={1}>
            <Typography type={"sm"} text={hero.currently} className="text-muted-foreground" />
            <Typography type={"h1"} text={"Jason Brutus"} className="mt-2" />
          </CustomAnimation>

          <CustomAnimation type="slideUpFadeIn" delay={0.4} duration={1} className="text-primary">
            <Typewriter texts={Object.values(hero.whoAmI)} />
          </CustomAnimation>

          <CustomAnimation type="slideUpFadeIn" delay={0.6} duration={1}>
            <p className="text-xl md:text-2xl font-semibold leading-snug text-balance">
              {hero.tagline}
            </p>
            <p className="mt-3 text-muted-foreground">{hero.description}</p>
          </CustomAnimation>

          <CustomAnimation
            type="slideUpFadeIn"
            delay={0.8}
            duration={1}
            className="flex flex-col sm:flex-row gap-3 mt-2"
          >
            <Link href={EMAIL_URL}>
              <TextIconButton
                text={hero.contactMe}
                icon="mail"
                size={"lg"}
                variant={"default"}
                className="w-full"
              />
            </Link>
            <DownloadResume lang={props.lang} resumeText={menu.resume} size="lg" />
            <Link href={`#case-studies`}>
              <TextIconButton
                text={hero.work}
                size={"lg"}
                variant={"secondary"}
                icon="suitcase"
                className="w-full"
              />
            </Link>
          </CustomAnimation>

          <CustomAnimation type="slideUpFadeIn" delay={1} duration={1}>
            <Contact />
          </CustomAnimation>
        </div>
      </div>
    </div>
  );
};
