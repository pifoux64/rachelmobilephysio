"use client";

import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface BenefitsProps {
  content: SiteContent["benefits"];
  sectionId: string;
}

export default function Benefits({ content, sectionId }: BenefitsProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id={sectionId} className="section-padding bg-cream">
      <div className="container-main">
        <div
          ref={ref}
          className={cn(
            "grid items-center gap-12 lg:grid-cols-2 lg:gap-20 transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft lg:order-1">
            <Image
              src="/images/in-home-treatment.jpg"
              alt={content.imageAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:order-2">
            <h2 className="font-display text-3xl leading-tight text-forest md:text-4xl">
              {content.title}
            </h2>

            <ul className="mt-10 space-y-6">
              {content.items.map((benefit) => (
                <li key={benefit.title} className="flex gap-4">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-medium text-forest">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
