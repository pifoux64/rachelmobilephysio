import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import contentEn from "@/data/content.en";

const sectionIds = {
  hero: "home",
  about: "about",
  services: "services",
  benefits: "benefits",
  contact: "contact",
  privacy: "privacy-policy",
};

export const metadata: Metadata = {
  title: contentEn.metadata.title,
  description: contentEn.metadata.description,
  alternates: {
    canonical: "https://rachelmobilephysio.ca/en",
    languages: {
      fr: "https://rachelmobilephysio.ca",
      en: "https://rachelmobilephysio.ca/en",
      "x-default": "https://rachelmobilephysio.ca",
    },
  },
  openGraph: {
    title: contentEn.metadata.openGraph.title,
    description: contentEn.metadata.openGraph.description,
    url: "https://rachelmobilephysio.ca/en",
    siteName: "Rachel's Mobile Physio",
    locale: contentEn.metadata.openGraph.locale,
    alternateLocale: contentEn.metadata.openGraph.alternateLocale,
    type: "website",
    images: [
      {
        url: "/images/hero-physiotherapy-home.jpg",
        width: 1200,
        height: 630,
        alt: contentEn.hero.imageAlt,
      },
    ],
  },
};

export default function EnPage() {
  return <HomePage content={contentEn} sectionIds={sectionIds} />;
}
