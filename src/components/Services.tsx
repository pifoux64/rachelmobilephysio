"use client";

import DynamicIcon from "@/components/DynamicIcon";
import SectionHeading from "@/components/SectionHeading";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface ServicesProps {
  content: SiteContent["services"];
  sectionId: string;
}

export default function Services({ content, sectionId }: ServicesProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id={sectionId} className="section-padding bg-pale-green">
      <div className="container-main">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div
          ref={ref}
          className={cn(
            "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          {content.items.map((service) => (
            <article
              key={service.title}
              className="card group flex h-full flex-col p-6 md:p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-pale-green text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                <DynamicIcon name={service.icon} className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl text-forest">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
