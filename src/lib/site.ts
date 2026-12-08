import type { Metadata } from "next";

// Canonical public host. Kept in code (not env) so the sitemap, robots and
// canonicals can never drift to another domain.
export const SITE_URL = "https://www.nestlingsafespace.com";
export const SITE_NAME = "The Nestling Space";
export const OG_IMAGE = "/Images/flyers/nestling-space-services-prices.webp";

export function pageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
}: {
  title: string | { absolute: string };
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const fullTitle = typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_ZW",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
