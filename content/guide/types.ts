export type GuideItem = Readonly<{
  number: string;
  title: string;
  introduction: string;
  questions: readonly string[];
  materials: readonly string[];
}>;

export type GuideContent = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  disclaimer: string;
  pdf: {
    href: string;
    label: string;
    note: string;
  };
  introduction: {
    title: string;
    paragraphs: readonly string[];
  };
  items: readonly GuideItem[];
  closing: {
    title: string;
    description: string;
    cta: {
      label: string;
      href: string;
    };
  };
}>;
