import { SITE } from "@/lib/site";

/**
 * JSON-LD structured data for the author (Person) and the site (WebSite).
 * Helps Google build a richer Knowledge Panel for the portfolio.
 */
export function StructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samarth Suthar",
    givenName: "Samarth",
    familyName: "Suthar",
    jobTitle: "AI / ML Engineer",
    description: SITE.description,
    email: `mailto:${SITE.authorEmail}`,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image`,
    sameAs: [
      "https://github.com/Samarth0016",
      "https://www.linkedin.com/in/samarth-suthar/",
      "https://leetcode.com/u/samarth_suthar/",
    ],
    knowsAbout: [
      "Retrieval-Augmented Generation",
      "Large Language Models",
      "pgvector",
      "BM25",
      "ResNet-50",
      "Computer Vision",
      "OpenCV",
      "FastAPI",
      "Postgres",
      "Docker",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Vidush Somany Institute of Technology and Research, Kadi",
    },
    worksFor: {
      "@type": "Organization",
      name: "eInfochips (An Arrow Electronics Company)",
      department: "AI-Studio",
      url: "https://www.einfochips.com",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: "Samarth Suthar",
      url: SITE.url,
    },
  };

  const article = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline:
      "Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded Intelligence",
    name: SITE.name,
    abstract: SITE.description,
    inLanguage: "en",
    datePublished: "2026-05-19",
    dateModified: "2026-05-19",
    author: {
      "@type": "Person",
      name: "Samarth Suthar",
      url: SITE.url,
    },
    keywords:
      "RAG, LLM, pgvector, ResNet-50, OpenCV, FastAPI, Docker, Redis, BM25, HyDE, Reciprocal Rank Fusion",
    identifier: "arXiv:2026.0519v3",
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
    </>
  );
}
