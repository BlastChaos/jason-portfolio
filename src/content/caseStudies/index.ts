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
