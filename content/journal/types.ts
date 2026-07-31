export type ArticleSlug = "da-dove-iniziare-ristrutturare-casa-storica";

export type JournalLink = Readonly<{
  label: string;
  href: `/${string}` | "/";
}>;

export type ArticleSection = Readonly<{
  id: string;
  title: string;
  paragraphs: readonly string[];
  checklist?: readonly string[];
}>;

export type JournalArticle = Readonly<{
  slug: ArticleSlug;
  metadata: {
    title: string;
    description: string;
    modifiedDate: `${number}-${number}-${number}`;
  };
  category: string;
  title: string;
  description: string;
  publishedLabel: string;
  readingTime: string;
  image: {
    src: `/${string}`;
    alt: string;
    width: number;
    height: number;
  };
  introduction: readonly string[];
  sections: readonly ArticleSection[];
  conclusion: {
    title: string;
    paragraphs: readonly string[];
  };
  sources: readonly Readonly<{
    label: string;
    href: `https://${string}`;
  }>[];
}>;

export type JournalContent = Readonly<{
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  featured: {
    label: string;
    article: JournalArticle;
    cta: JournalLink;
  };
  purpose: {
    title: string;
    paragraphs: readonly string[];
  };
  upcoming: {
    title: string;
    introduction: string;
    items: readonly Readonly<{
      title: string;
      intent: string;
    }>[];
  };
  finalCta: {
    title: string;
    description: string;
    cta: JournalLink;
  };
}>;
