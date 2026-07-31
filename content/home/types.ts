export type HomeLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type HomeService = Readonly<{
  title: string;
  description: string;
  href: `/${string}`;
}>;

export type HomeProject = Readonly<{
  title: string;
  place: string;
  status: string;
  image: {
    src: `/${string}`;
    alt: string;
    width: number;
    height: number;
  };
  href: `/${string}`;
}>;

export type HomeContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: HomeLink;
    secondaryCta: HomeLink;
    image: {
      src: `/${string}`;
      alt: string;
      width: number;
      height: number;
    };
  };
  manifesto: {
    title: string;
    body: readonly string[];
  };
  services: {
    title: string;
    introduction: string;
    image: {
      src: `/${string}`;
      alt: string;
      width: number;
      height: number;
      caption: string;
    };
    items: readonly HomeService[];
  };
  featuredProject: HomeProject &
    Readonly<{
      description: string;
      supportingImage: {
        src: `/${string}`;
        alt: string;
        width: number;
        height: number;
      };
    }>;
  projects: {
    title: string;
    introduction: string;
    items: readonly HomeProject[];
    cta: HomeLink;
  };
  method: {
    title: string;
    introduction: string;
    steps: readonly Readonly<{
      title: string;
      description: string;
    }>[];
    cta: HomeLink;
  };
  profile: {
    title: string;
    body: readonly string[];
    image: {
      src: `/${string}`;
      alt: string;
      width: number;
      height: number;
    };
    cta: HomeLink;
  };
  guide: {
    title: string;
    description: string;
    note: string;
    cta: HomeLink;
  };
  faq: {
    title: string;
    items: readonly Readonly<{
      question: string;
      answer: string;
    }>[];
    cta: HomeLink;
  };
}>;
