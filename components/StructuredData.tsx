import { SITE } from "@/lib/site";

/** JSON-LD for the person and the site. */
export function StructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: "Samarth Suthar",
    givenName: "Samarth",
    familyName: "Suthar",
    jobTitle: "AI Engineer",
    description: SITE.description,
    email: `mailto:${SITE.email}`,
    url: SITE.url,
    sameAs: [SITE.links.github, SITE.links.linkedin, SITE.links.leetcode],
    knowsAbout: [
      "AI agents",
      "Retrieval-augmented generation",
      "Large language models",
      "On-device LLM inference",
      "pgvector",
      "FastAPI",
      "PostgreSQL",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Vidush Somany Institute of Technology and Research",
    },
    worksFor: {
      "@type": "Organization",
      name: "eInfochips (an Arrow company)",
      url: "https://www.einfochips.com",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
