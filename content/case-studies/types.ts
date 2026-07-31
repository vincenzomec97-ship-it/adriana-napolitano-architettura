export type CaseStudySlug =
  | "palazzo-ducale-castelpoto"
  | "chiesa-del-carmine-airola"
  | "ex-ospedale-leonardo-bianchi"
  | "viale-palmiro-togliatti";

export type CaseStudyImage = Readonly<{
  src: `/${string}`;
  alt: string;
  width: number;
  height: number;
  caption: string;
}>;

export type CaseStudy = Readonly<{
  slug: CaseStudySlug;
  format: "complete" | "compact";
  metadata: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: CaseStudyImage;
  };
  facts: readonly Readonly<{
    label: string;
    value: string;
  }>[];
  introduction: {
    title: string;
    paragraphs: readonly string[];
  };
  challenge: {
    title: string;
    description: string;
    constraints: readonly string[];
  };
  process: {
    title: string;
    steps: readonly Readonly<{
      title: string;
      description: string;
    }>[];
  };
  proposal: {
    title: string;
    paragraphs: readonly string[];
    strategies: readonly string[];
  };
  gallery: readonly CaseStudyImage[];
  outcome: {
    title: string;
    description: string;
    note: string;
  };
  nextProject: {
    label: string;
    title: string;
    href: `/progetti/${CaseStudySlug}`;
  };
}>;
