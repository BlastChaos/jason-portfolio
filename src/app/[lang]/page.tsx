import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { Menu } from "@/Section/Menu/ui/Menu";
import { Hero } from "@/Section/Hero/ui/Hero";
import { Section } from "@/Section/shared/ui/Section";
import { Projects } from "@/Section/Project/ui/projects";
import { Education } from "@/Section/Education/ui/Education";
import { IconsType } from "@/components/ui/icons";
import { ContactMe } from "@/Section/ContactMe/ui/ContactMe";
import { Footer } from "@/Section/Footer/ui/Footer";

import { AboutMe } from "@/Section/AboutMe/ui/AboutMe";
import { BackToTopButton } from "@/Section/shared/ui/BackToTopButton";
import { WorkExperience } from "@/Section/workExperience/ui/workExperience";
import { Skill } from "@/Section/Skill/ui/Skill";
import { CaseStudies } from "@/Section/CaseStudies/ui/CaseStudies";

export type SectionType = {
  id: string;
  header?: {
    titleName: string;
    quote?: string;
    description?: string;
  };
  icon: IconsType;
  menuName: string;
  fullBleed?: boolean;
  children: React.ReactNode;
};

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const { headers, menu } = await getDictionary(lang);
  const sections: SectionType[] = [
    {
      id: "home",
      icon: "home",
      menuName: menu.home,
      fullBleed: true,
      children: <Hero lang={lang} />,
    },
    {
      id: "case-studies",
      icon: "idea",
      header: {
        titleName: headers.caseStudies,
        description: headers.caseStudiesQuote,
      },
      menuName: menu.caseStudies,
      children: <CaseStudies lang={lang} />,
    },
    {
      id: "work",
      header: {
        titleName: headers.workExperience,
        quote: headers.workExperienceQuote,
      },
      icon: "suitcase",
      menuName: menu.work,
      children: <WorkExperience lang={lang} />,
    },
    {
      id: "projects",
      header: {
        titleName: headers.project,
        quote: headers.projectQuote,
      },
      icon: "folder",
      menuName: headers.project,
      children: <Projects lang={lang} />,
    },
    {
      id: "about",
      icon: "avatar",
      header: {
        titleName: headers.aboutMe,
        quote: headers.aboutMeQuote,
      },
      menuName: menu.about,
      children: <AboutMe lang={lang} />,
    },
    {
      id: "skill",
      header: {
        titleName: headers.skill,
        quote: headers.skillQuote,
      },
      icon: "gear",
      menuName: menu.skill,
      children: <Skill lang={lang} />,
    },
    {
      id: "education",
      header: {
        titleName: headers.Education,
        quote: headers.educationQuote,
      },
      icon: "graduationHat",
      menuName: menu.education,
      children: <Education lang={lang} />,
    },
    {
      id: "contact",
      header: {
        titleName: headers.contact,
        quote: headers.contactQuote,
      },
      icon: "alternateEmail",
      menuName: menu.contact,
      children: <ContactMe lang={lang} />,
    },
  ];
  return (
    <div className="relative w-full overflow-x-hidden">
      <Menu lang={lang} sections={sections} />
      <main>
        {sections.map((section, index) => (
          <Section
            key={section.id}
            id={section.id}
            header={section.header}
            useSecondaryBgColor={index % 2 === 0}
            fullBleed={section.fullBleed}
          >
            {section.children}
          </Section>
        ))}
      </main>
      <BackToTopButton label={menu.backToTop} />

      <Footer lang={lang} />
    </div>
  );
}
