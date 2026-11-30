import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE.name}: ${SITE.description}`,
};

type PageMetaInput = {
  title: string;
  description: string;
  /** Route path, e.g. "/work/kneen". */
  path: string;
  type?: "website" | "article";
  /** ISO date; used for articles only. */
  publishedTime?: string;
};

/**
 * Metadata for a subpage. Next.js replaces (not merges) the root `openGraph`
 * and `twitter` objects when a page sets its own, so both are rebuilt here in
 * full, including the share image.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      images: [OG_IMAGE],
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: [SITE.url] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
