import { caseStudiesIt } from "./it";

import type { CaseStudySlug } from "./types";

export const caseStudies = caseStudiesIt;

export function getCaseStudy(slug: string) {
  return caseStudies.find((project) => project.slug === slug);
}

export const caseStudySlugs = caseStudies.map(
  (project) => project.slug,
) as readonly CaseStudySlug[];

export type { CaseStudy, CaseStudySlug } from "./types";
