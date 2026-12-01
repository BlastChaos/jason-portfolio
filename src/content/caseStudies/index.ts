import syncErrors from "./syncErrors";
import mobileDatabase from "./mobileDatabase";
import aiAgent from "./aiAgent";
import gecko from "./gecko";
import type { CaseStudyInfo } from "../types";

/** Display order. */
export const caseStudies: CaseStudyInfo[] = [syncErrors, mobileDatabase, aiAgent, gecko];

export const syncErrorRate = [
  { month: { en: "Jun", fr: "juin" }, rate: 2.0 },
  { month: { en: "Jul", fr: "juil." }, rate: 1.95 },
  { month: { en: "Aug", fr: "août" }, rate: 0.89 },
  { month: { en: "Sep", fr: "sept." }, rate: 0.51 },
  { month: { en: "Oct", fr: "oct." }, rate: 0.64 },
  { month: { en: "Nov", fr: "nov." }, rate: 0.24 },
];

// PostHog span for the prompt-injection check, before vs after the change merged on 2026-07-20.
export const safetyCheckLatency = [
  { label: { en: "Median", fr: "Médiane" }, before: 3.23, after: 1.57 },
  { label: { en: "Slowest 10%", fr: "10 % plus lentes" }, before: 10.71, after: 3.35 },
  { label: { en: "Slowest 1%", fr: "1 % plus lentes" }, before: 24.93, after: 8.4 },
];
