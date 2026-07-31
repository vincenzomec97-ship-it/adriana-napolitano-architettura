export type FaqLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type FaqContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    cta: FaqLink;
  };
  groups: readonly Readonly<{
    title: string;
    items: readonly Readonly<{
      question: string;
      answer: string;
      link?: FaqLink;
    }>[];
  }>[];
  finalCta: {
    title: string;
    description: string;
    cta: FaqLink;
  };
}>;
