import { siteContent } from "@/content/site";
import { absoluteUrl, isPublicIndexingEnabled } from "@/lib/seo";

const personId = () => `${absoluteUrl("/")}#person`;
const websiteId = () => `${absoluteUrl("/")}#website`;

export function createPersonData() {
  const url = absoluteUrl("/");
  const image = absoluteUrl(
    "/images/profile/adriana-napolitano-portrait-centered.webp",
  );

  if (!isPublicIndexingEnabled || !url || !image) {
    return null;
  }

  return {
    "@type": "Person",
    "@id": personId(),
    name: siteContent.brand.name,
    url,
    image,
    jobTitle: "Architetta",
    description:
      "Architetta con base a Milano, attiva nella progettazione, nel restauro e nella valorizzazione dell’esistente.",
    email: siteContent.contact.email,
    telephone: siteContent.contact.phoneLabel,
    sameAs: [siteContent.contact.linkedinHref],
    knowsAbout: [
      "Architettura",
      "Restauro architettonico",
      "Ristrutturazione",
      "Valorizzazione dell’esistente",
    ],
    workLocation: {
      "@type": "City",
      name: "Milano",
    },
  };
}

export function createHomeStructuredData() {
  const url = absoluteUrl("/");
  const person = createPersonData();

  if (!url || !person) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": websiteId(),
        url,
        name: `${siteContent.brand.name} — ${siteContent.brand.descriptor}`,
        description: siteContent.brand.payoff,
        inLanguage: "it-IT",
        publisher: { "@id": personId() },
      },
    ],
  };
}

export function createProfileStructuredData() {
  const url = absoluteUrl("/studio/");
  const person = createPersonData();

  if (!url || !person) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile-page`,
    url,
    name: `Profilo di ${siteContent.brand.name}`,
    inLanguage: "it-IT",
    mainEntity: person,
  };
}

type BreadcrumbItem = Readonly<{
  name: string;
  path: string;
}>;

export function createBreadcrumbStructuredData(
  items: readonly BreadcrumbItem[],
) {
  if (!isPublicIndexingEnabled) {
    return null;
  }

  const itemListElement = items.flatMap((item, index) => {
    const url = absoluteUrl(item.path);

    return url
      ? [
          {
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: url,
          },
        ]
      : [];
  });

  if (itemListElement.length !== items.length) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
}

type ArticleDataOptions = Readonly<{
  path: string;
  headline: string;
  description: string;
  imagePath: string;
  dateModified: string;
}>;

export function createArticleStructuredData({
  path,
  headline,
  description,
  imagePath,
  dateModified,
}: ArticleDataOptions) {
  const url = absoluteUrl(path);
  const image = absoluteUrl(imagePath);

  if (!isPublicIndexingEnabled || !url || !image) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline,
    description,
    image: [image],
    dateModified,
    inLanguage: "it-IT",
    author: { "@id": personId() },
    publisher: { "@id": personId() },
  };
}
