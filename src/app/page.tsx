import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import contentFr from "@/data/content.fr";

const sectionIds = {
  hero: "accueil",
  about: "a-propos",
  services: "services",
  benefits: "avantages",
  contact: "contact",
  privacy: "politique-confidentialite",
};

export const metadata: Metadata = {
  title: contentFr.metadata.title,
  description: contentFr.metadata.description,
  alternates: {
    canonical: "https://rachelmobilephysio.ca",
    languages: {
      fr: "https://rachelmobilephysio.ca",
      en: "https://rachelmobilephysio.ca/en",
      "x-default": "https://rachelmobilephysio.ca",
    },
  },
  openGraph: {
    title: contentFr.metadata.openGraph.title,
    description: contentFr.metadata.openGraph.description,
    url: "https://rachelmobilephysio.ca",
    siteName: "Rachel's Mobile Physio",
    locale: contentFr.metadata.openGraph.locale,
    alternateLocale: contentFr.metadata.openGraph.alternateLocale,
    type: "website",
    images: [
      {
        url: "/images/hero-physiotherapy-home.jpg",
        width: 1200,
        height: 630,
        alt: contentFr.hero.imageAlt,
      },
    ],
  },
};

export default function Page() {
  return <HomePage content={contentFr} sectionIds={sectionIds} />;
}
