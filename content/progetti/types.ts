export type ProjectLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type ProjectImage = Readonly<{
  src: `/${string}`;
  alt: string;
  width: number;
  height: number;
}>;

export type ProjectSummary = Readonly<{
  href: `/progetti/${string}`;
  title: string;
  place: string;
  category: string;
  status: string;
  credit: string;
  description: string;
  contribution: string;
  image: ProjectImage;
}>;

export type ProgettiContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: ProjectLink;
    secondaryCta: ProjectLink;
  };
  transparency: {
    title: string;
    description: string;
  };
  featured: ProjectSummary & {
    supportingImage: ProjectImage;
  };
  archive: {
    title: string;
    introduction: string;
    items: readonly ProjectSummary[];
  };
  reading: {
    title: string;
    items: readonly Readonly<{
      title: string;
      description: string;
    }>[];
  };
  finalCta: {
    title: string;
    description: string;
    cta: ProjectLink;
  };
}>;
