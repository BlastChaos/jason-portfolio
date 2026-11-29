import { getDictionary, Locale } from "@/dictionaries/dictionaries";
import { Typography } from "@/components/ui/typography";
import { Icons } from "@/components/ui/icons";
import { Card } from "@/components/ui/card";
import { CustomAnimation } from "@/Section/shared/ui/CustomAnimation";
import Link from "next/link";
import { CopyEmailButton } from "./CopyEmailButton";
import { TextIconButton } from "@/components/ui/button";
import {
  EMAIL_ADDRESS,
  EMAIL_URL,
  LINKEDIN_URL,
  GITHUB_URL,
  DEVPOST_URL,
} from "../utilities/contactInfo";

type Props = {
  lang: Locale;
};
export const ContactMe: React.FC<Props> = async (props: Props) => {
  const { contact, freelance } = await getDictionary(props.lang);

  const contactMethods = [
    {
      icon: "mail" as const,
      label: contact.email,
      href: EMAIL_URL,
      action: "mailto",
    },
    {
      icon: "linkedin" as const,
      label: contact.linkedin,
      href: LINKEDIN_URL,
      action: "external",
    },
    {
      icon: "github" as const,
      label: contact.github,
      href: GITHUB_URL,
      action: "external",
    },
    {
      icon: "devpost" as const,
      label: contact.devpost,
      href: DEVPOST_URL,
      action: "external",
    },
  ];

  const removeHttps = (url: string) => {
    return url
      .replace("https://", "")
      .replace("mailto:", "")
      .replace("www.", "")
      .replace(/\/$/, "");
  };

  return (
    <div className="flex flex-col gap-8">
      <CustomAnimation
        type="slideUpFadeIn"
        delay={0.2}
        duration={1}
        className="flex flex-col gap-2"
      >
        <Typography
          type="lg"
          text={contact.description1}
          className="text-center mx-auto whitespace-pre-line"
        />
        <Typography
          type="lg"
          text={contact.description2}
          className="text-center max-w-2xl mx-auto whitespace-pre-line"
        />
      </CustomAnimation>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
        {contactMethods.map((method, index) => (
          <CustomAnimation
            key={method.icon}
            type="slideUpFadeIn"
            delay={0.4 + index * 0.1}
            duration={1}
          >
            <Card animationType="top" className="p-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-row items-center gap-3">
                  <Icons iconType={method.icon} size="lg" />
                  <Typography type="h3" text={method.label} className="text-lg" />
                </div>
                <div className="flex flex-row flex-wrap items-center gap-3">
                  <Link
                    href={method.href}
                    target={method.action === "external" ? "_blank" : undefined}
                    rel={method.action === "external" ? "noopener noreferrer" : undefined}
                    className="group"
                  >
                    <Typography
                      type="md"
                      text={removeHttps(method.href)}
                      className="text-primary group-hover:underline transition-all"
                    />
                  </Link>
                  {method.action === "mailto" && (
                    <CopyEmailButton
                      email={EMAIL_ADDRESS}
                      copyLabel={contact.copyEmail}
                      copiedLabel={contact.emailCopied}
                    />
                  )}
                </div>
              </div>
            </Card>
          </CustomAnimation>
        ))}
      </div>

      <CustomAnimation
        type="slideUpFadeIn"
        delay={0.4}
        duration={1}
        className="max-w-4xl mx-auto w-full"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6 rounded-2xl border border-mint/40 bg-mint/10 p-6 md:p-8">
          <div className="flex flex-col gap-2 md:flex-1">
            <h3 className="font-display text-4xl font-semibold leading-none">{freelance.title}</h3>
            <p className="text-muted-foreground max-w-xl">{freelance.description}</p>
          </div>
          <Link href={EMAIL_URL} className="shrink-0">
            <TextIconButton
              text={freelance.cta}
              icon="mail"
              size="lg"
              variant="default"
              className="w-full"
            />
          </Link>
        </div>
      </CustomAnimation>
    </div>
  );
};
