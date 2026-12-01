import type { Locale } from "@/dictionaries/dictionaries";
import type { ProjectInfo } from "../types";

export function projectLinkFor(project: Pick<ProjectInfo, "projectLink">, lang: Locale) {
  const link = project.projectLink;
  return typeof link === "string" ? link : link?.[lang];
}
