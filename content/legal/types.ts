export type LegalSection = Readonly<{
  title: string;
  paragraphs: readonly string[];
  items?: readonly string[];
}>;

export type LegalPageContent = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  updatedLabel: string;
  notice: {
    title: string;
    description: string;
  };
  sections: readonly LegalSection[];
  sources: readonly {
    label: string;
    href: `https://${string}`;
  }[];
}>;

export type LegalContent = Readonly<{
  privacy: LegalPageContent;
  cookie: LegalPageContent;
}>;
