export type ServiceLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type ServiceImage = Readonly<{
  src: `/${string}`;
  alt: string;
  width: number;
  height: number;
}>;

export type ServiziContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: ServiceLink;
    secondaryCta: ServiceLink;
    image: ServiceImage;
  };
  orientation: {
    title: string;
    paragraphs: readonly string[];
  };
  services: {
    title: string;
    introduction: string;
    items: readonly Readonly<{
      id: string;
      number: string;
      title: string;
      summary: string;
      forWhom: string;
      activities: readonly string[];
      outcome: string;
      boundary: string;
      image: ServiceImage;
      relatedProject: string;
    }>[];
  };
  scope: {
    title: string;
    description: string;
    items: readonly Readonly<{
      title: string;
      description: string;
    }>[];
  };
  consultation: {
    title: string;
    description: string;
    cta: ServiceLink;
  };
}>;
