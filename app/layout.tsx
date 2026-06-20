import type { Metadata, Viewport } from "next";
import { Crimson_Pro, JetBrains_Mono, Inter } from "next/font/google";
import { SITE } from "@/lib/site";
import { ThemeInit } from "@/components/ThemeInit";
import { StructuredData } from "@/components/StructuredData";
import { ClientExtras } from "@/components/ClientExtras";
import { PageTransition } from "@/components/PageTransition";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-crimson-pro",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:
      "Samarth Suthar — Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded Intelligence",
    template: "%s — Suthar, S. [arXiv:2026.0519v3]",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [
    {
      name: "Samarth Suthar",
      url: "https://github.com/Samarth0016",
    },
  ],
  creator: "Samarth Suthar",
  publisher: "Samarth Suthar",
  category: "technology",
  keywords: [
    "Samarth Suthar",
    "AI engineer portfolio",
    "RAG",
    "retrieval-augmented generation",
    "pgvector",
    "ResNet-50",
    "medical computer vision",
    "OpenCV",
    "FastAPI",
    "Postgres",
    "BM25",
    "HyDE",
    "Reciprocal Rank Fusion",
    "applied AI engineer",
    "ML engineer India",
    "eInfochips",
    "computer engineering portfolio",
    "Kneen",
    "Kidnex",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title:
      "Samarth Suthar — Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded Intelligence",
    description: SITE.description,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "Suthar, S. — Portfolio Preprint (arXiv:2026.0519v3)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samarth Suthar — Portfolio Preprint [arXiv:2026.0519v3]",
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${crimsonPro.variable} ${jetbrainsMono.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeInit />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <StructuredData />
        <PageTransition>{children}</PageTransition>
        <ClientExtras />
      </body>
    </html>
  );
}
