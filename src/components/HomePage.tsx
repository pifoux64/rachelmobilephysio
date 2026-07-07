import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InsuranceBanner from "@/components/InsuranceBanner";
import Introduction from "@/components/Introduction";
import Process from "@/components/Process";
import Services from "@/components/Services";
import type { SiteContent } from "@/types/content";

interface SectionIds {
  hero: string;
  about: string;
  services: string;
  benefits: string;
  contact: string;
  privacy: string;
}

interface HomePageProps {
  content: SiteContent;
  sectionIds: SectionIds;
}

export default function HomePage({ content, sectionIds }: HomePageProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: content.structuredData.name,
    description: content.structuredData.description,
    url: content.structuredData.url,
    telephone: content.structuredData.telephone,
    email: content.structuredData.email,
    areaServed: content.structuredData.areaServed,
    "@id": content.structuredData.url,
    medicalSpecialty: "Physiotherapy",
    availableService: {
      "@type": "MedicalTherapy",
      name: "In-home physiotherapy",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a href="#main-content" className="skip-link">
        {content.skipToContent}
      </a>

      <Header content={content} contactHref={`#${sectionIds.contact}`} />

      <main id="main-content">
        <Hero
          content={content.hero}
          sectionId={sectionIds.hero}
          servicesHref={`#${sectionIds.services}`}
          contactHref={`#${sectionIds.contact}`}
        />
        <Introduction content={content.introduction} />
        <About content={content.about} sectionId={sectionIds.about} />
        <Services content={content.services} sectionId={sectionIds.services} />
        <Benefits content={content.benefits} sectionId={sectionIds.benefits} />
        <Process content={content.process} />
        <InsuranceBanner content={content.insurance} />
        <Contact
          content={content.contact}
          formLabels={content.contactForm}
          sectionId={sectionIds.contact}
        />
      </main>

      <Footer
        content={content.footer}
        businessName={content.contact.businessName}
        privacyHref={`#${sectionIds.privacy}`}
      />

      <section
        id={sectionIds.privacy}
        className="sr-only"
        aria-label={content.footer.privacyPolicy}
      >
        <p>{content.footer.privacyPolicy}</p>
      </section>
    </>
  );
}
