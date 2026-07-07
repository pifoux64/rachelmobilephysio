"use client";

import { Globe, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface ContactProps {
  content: SiteContent["contact"];
  formLabels: SiteContent["contactForm"];
  sectionId: string;
}

export default function Contact({
  content,
  formLabels,
  sectionId,
}: ContactProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id={sectionId} className="section-padding bg-forest text-white">
      <div className="container-main">
        <div
          ref={ref}
          className={cn(
            "grid gap-12 lg:grid-cols-2 lg:gap-16 transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <div>
            <h2 className="font-display text-3xl leading-tight text-white md:text-4xl lg:text-[2.75rem]">
              {content.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-cream/85">
              {content.description}
            </p>

            <div className="mt-10 space-y-5">
              <p className="font-display text-xl text-gold">
                {content.businessName}
              </p>

              <a
                href={`tel:${content.phone}`}
                className="flex min-h-11 items-center gap-3 text-cream/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                aria-label={content.phoneAria}
              >
                <Phone className="h-5 w-5 shrink-0 text-sage-200" aria-hidden="true" />
                {content.phoneDisplay}
              </a>

              <a
                href={`mailto:${content.email}`}
                className="flex min-h-11 items-center gap-3 text-cream/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                aria-label={content.emailAria}
              >
                <Mail className="h-5 w-5 shrink-0 text-sage-200" aria-hidden="true" />
                {content.email}
              </a>

              <a
                href={`https://${content.website}`}
                className="flex min-h-11 items-center gap-3 text-cream/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                aria-label={content.websiteAria}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe className="h-5 w-5 shrink-0 text-sage-200" aria-hidden="true" />
                {content.website}
              </a>

              <p className="flex min-h-11 items-center gap-3 text-cream/90">
                <MapPin className="h-5 w-5 shrink-0 text-sage-200" aria-hidden="true" />
                {content.serviceArea}
              </p>
            </div>
          </div>

          <ContactForm labels={formLabels} />
        </div>
      </div>
    </section>
  );
}
