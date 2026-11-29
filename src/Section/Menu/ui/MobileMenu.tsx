"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Icons, IconsType } from "@/components/ui/icons";
import { Locale } from "@/dictionaries/dictionaries";
import { Contact } from "@/Section/Hero/ui/Contact";
import { cn } from "@/utilities/utils";
import useActiveSection from "../hook/useGetActiveSession";
import { DownloadResume } from "./DownloadResume";

type Props = {
  lang: Locale;
  sections: { id: string; menuName: string; icon: IconsType }[];
  labels: { open: string; close: string; resume: string };
};

export const MobileMenu: React.FC<Props> = ({ lang, sections, labels }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const sectionIds = useMemo(() => sections.map((section) => section.id), [sections]);
  const activeSection = useActiveSection(sectionIds);

  // A modal <dialog> traps focus and closes on Escape by itself; the page behind just shouldn't scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Closes right away, before the link's jump, so the page can scroll to the section.
  const close = () => {
    dialogRef.current?.close();
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={labels.open}
        aria-expanded={open}
        className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Icons iconType="hamburger" size="md" />
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-label={labels.open}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground backdrop:bg-background/80 open:flex open:flex-col open:animate-in open:fade-in open:slide-in-from-top-2 motion-reduce:open:animate-none"
      >
        <div className="flex h-menu shrink-0 items-center justify-between px-[clamp(1.5rem,8vw,9rem)] border-b">
          <Link
            href="#home"
            onClick={close}
            className="font-display text-3xl font-semibold leading-none"
          >
            Jason Brutus
          </Link>
          <button
            type="button"
            onClick={close}
            aria-label={labels.close}
            className="inline-flex size-11 items-center justify-center rounded-lg hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-[clamp(1.5rem,8vw,9rem)] py-4">
          <ul className="flex flex-col">
            {sections.map((section) => {
              const active = activeSection === section.id;
              return (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    onClick={close}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "flex min-h-14 items-center gap-4 rounded-xl px-3 font-display text-3xl font-semibold leading-none",
                      active ? "bg-primary/15 text-primary" : "hover:bg-accent",
                    )}
                  >
                    <Icons iconType={section.icon} size="md" />
                    {section.menuName}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 flex-col gap-4 border-t px-[clamp(1.5rem,8vw,9rem)] py-5">
          <DownloadResume lang={lang} resumeText={labels.resume} size="lg" />
          <Contact />
        </div>
      </dialog>
    </>
  );
};
