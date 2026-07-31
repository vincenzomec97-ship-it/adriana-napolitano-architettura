import { firstArticleIt, journalContentIt } from "./it";

export const journalContent = journalContentIt;
export const journalArticles = [firstArticleIt] as const;

export function getJournalArticle(slug: string) {
  return journalArticles.find((article) => article.slug === slug);
}

export type {
  ArticleSlug,
  JournalArticle,
  JournalContent,
} from "./types";
