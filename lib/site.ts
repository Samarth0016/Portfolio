export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://samarth-suthar.dev",
  name: "Samarth Suthar — Portfolio",
  shortName: "Suthar, S.",
  arxivId: "arXiv:2026.0519v3",
  description:
    "Working portfolio of Samarth Suthar — a final-year Computer Engineering student building retrieval-augmented systems for healthcare, embedded devices, and computer vision. RAG · pgvector · ResNet-50 · FastAPI.",
  authorEmail: "sutharsamarth16@gmail.com",
  twitter: "@samarth_suthar",
  locale: "en_US",
  ogImage: "/opengraph-image",
} as const;

export type PageMeta = {
  title: string;
  description: string;
  path: string;
};
