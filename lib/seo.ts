import type { Metadata } from "next";

import { siteContent } from "@/content/site";

const DEFAULT_SOCIAL_IMAGE = {
  path: "/images/brand/adriana-napolitano-social-preview.webp",
  width: 1200,
  height: 630,
  alt: "Tavolo di progetto con disegno architettonico, materiali e spazio storico",
} as const;

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

function readPublicSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (!['http:', 'https:'].includes(url.protocol)) {
      return null;
    }

    url.pathname = url.pathname.replace(/\/$/, "");
    return url;
  } catch {
    return null;
  }
}

export const publicSiteUrl = readPublicSiteUrl();
export const isPublicIndexingEnabled = Boolean(
  publicSiteUrl && !LOCAL_HOSTS.has(publicSiteUrl.hostname),
);

export function absoluteUrl(pathname: string) {
  if (!publicSiteUrl) {
    return undefined;
  }

  const normalizedPath = pathname.startsWith("/")
    ? pathname
    : `/${pathname}`;

  const basePath = publicSiteUrl.pathname.replace(/\/$/, "");
  return new URL(`${basePath}${normalizedPath}`, publicSiteUrl.origin).toString();
}

type PageMetadataOptions = Readonly<{
  title: string;
  description: string;
  path: string;
  image?: Readonly<{
    path: string;
    width: number;
    height: number;
    alt: string;
  }>;
  type?: "website" | "article";
  modifiedTime?: string;
  index?: boolean;
}>;

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SOCIAL_IMAGE,
  type = "website",
  modifiedTime,
  index = true,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const socialImage = absoluteUrl(image.path);
  const socialTitle = title.includes(siteContent.brand.name)
    ? title
    : `${title} | ${siteContent.brand.name}`;
  const canIndex = index && isPublicIndexingEnabled;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    robots: {
      index: canIndex,
      follow: canIndex || !index,
      googleBot: {
        index: canIndex,
        follow: canIndex || !index,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph:
      type === "article"
        ? {
            type,
            locale: "it_IT",
            siteName: `${siteContent.brand.name} — ${siteContent.brand.descriptor}`,
            title: socialTitle,
            description,
            url: canonical,
            modifiedTime,
            authors: [siteContent.brand.name],
            images: socialImage
              ? [
                  {
                    url: socialImage,
                    width: image.width,
                    height: image.height,
                    alt: image.alt,
                  },
                ]
              : undefined,
          }
        : {
            type,
            locale: "it_IT",
            siteName: `${siteContent.brand.name} — ${siteContent.brand.descriptor}`,
            title: socialTitle,
            description,
            url: canonical,
            images: socialImage
              ? [
                  {
                    url: socialImage,
                    width: image.width,
                    height: image.height,
                    alt: image.alt,
                  },
                ]
              : undefined,
          },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}

export const defaultSocialImage = DEFAULT_SOCIAL_IMAGE;
