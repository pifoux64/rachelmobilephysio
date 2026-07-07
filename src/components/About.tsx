"use client";

import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface AboutProps {
  content: SiteContent["about"];
  sectionId: string;
}

export default function About({ content, sectionId }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id={sectionId} className="section-padding bg-white">
      <div className="container-main">
        <div
          ref={ref}
          className={cn(
            "grid items-center gap-12 lg:grid-cols-2 lg:gap-16 transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft lg:aspect-[3/4]">
            <Image
              src="/images/rachel-portrait.jpg"
              alt={content.imageAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow={content.eyebrow}
              title={content.title}
              align="left"
              className="mb-6"
            />
            <div className="space-y-4 text-text-secondary leading-relaxed">
              {content.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-4 border-gold pl-6">
              <p className="font-display text-xl italic leading-relaxed text-forest">
                &ldquo;{content.quote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-8 inline-flex items-center rounded-full bg-pale-green px-5 py-2.5 text-sm font-medium text-forest">
              {content.badge}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
