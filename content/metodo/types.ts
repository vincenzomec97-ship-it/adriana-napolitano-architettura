export type MethodLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type MethodContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: {
      src: `/${string}`;
      alt: string;
      width: number;
      height: number;
      caption: string;
    };
    primaryCta: MethodLink;
    secondaryCta: MethodLink;
  };
  principle: {
    title: string;
    paragraphs: readonly string[];
  };
  process: {
    title: string;
    introduction: string;
    chapters: readonly Readonly<{
      title: string;
      description: string;
      phases: readonly Readonly<{
        title: string;
        question: string;
        description: string;
        outcome: string;
      }>[];
    }>[];
  };
  preparation: {
    title: string;
    introduction: string;
    groups: readonly Readonly<{
      title: string;
      items: readonly string[];
    }>[];
  };
  firstContact: {
    title: string;
    description: string;
    outcomes: readonly Readonly<{
      title: string;
      description: string;
    }>[];
  };
  boundaries: {
    title: string;
    description: string;
  };
}>;
