import { Card } from "@/components/ui/card";
import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { DownloadResume } from "./DownloadResume";
import { SectionType } from "@/app/[lang]/page";
import { MenuSections } from "./MenuSections";
import { MobileMenu } from "./MobileMenu";
import Link from "next/link";

type Props = {
  lang: Locale;
  sections: SectionType[];
};
export const Menu: React.FC<Props> = async (props: Props) => {
  const { menu } = await getDictionary(props.lang);

  return (
    <div className="fixed md:flex top-0 z-10 w-full">
      <Card
        animationType="none"
        className="flex flex-row h-menu gap-4 w-full rounded-t-none rounded-b-md p-0"
      >
        {/* Three columns on desktop: name left, sections centred, résumé right. Side margins match the hero gutter so the name lines up with the hero text. */}
        <div className="w-full px-[clamp(1.5rem,8vw,9rem)] flex flex-row items-center md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <Link
            href="#home"
            className="font-display text-3xl font-semibold leading-none whitespace-nowrap justify-self-start"
          >
            Jason Brutus
          </Link>
          <nav className="hidden md:flex items-center">
            <MenuSections sections={props.sections} />
          </nav>
          <div className="hidden md:flex justify-self-end">
            <DownloadResume lang={props.lang} resumeText={menu.resume} className="" />
          </div>
          <div className="flex md:hidden ml-auto items-center">
            <MobileMenu
              lang={props.lang}
              sections={props.sections.map(({ id, menuName, icon }) => ({ id, menuName, icon }))}
              labels={{ open: menu.open, close: menu.close, resume: menu.resume }}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};
