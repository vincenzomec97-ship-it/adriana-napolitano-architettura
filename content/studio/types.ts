export type StudioLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type StudioContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: {
      src: `/${string}`;
      alt: string;
      width: number;
      height: number;
    };
    primaryCta: StudioLink;
    secondaryCta: StudioLink;
  };
  profile: {
    title: string;
    paragraphs: readonly string[];
    statement: string;
  };
  focus: {
    title: string;
    introduction: string;
    items: readonly Readonly<{
      title: string;
      description: string;
    }>[];
  };
  experience: {
    title: string;
    introduction: string;
    items: readonly Readonly<{
      period: string;
      title: string;
      context: string;
      description: string;
    }>[];
  };
  education: {
    title: string;
    degree: {
      period: string;
      title: string;
      institution: string;
      thesis: string;
      result: string;
    };
    diploma: {
      period: string;
      title: string;
      institution: string;
    };
  };
  capabilities: {
    title: string;
    introduction: string;
    groups: readonly Readonly<{
      title: string;
      items: readonly string[];
    }>[];
    languages: string;
  };
  collaboration: {
    title: string;
    description: string;
    cta: StudioLink;
  };
}>;
