"use client";

import { Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface HeroProps {
  content: SiteContent["hero"];
  sectionId: string;
  servicesHref: string;
  contactHref: string;
}

export default function Hero({
  content,
  sectionId,
  servicesHref,
  contactHref,
}: HeroProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id={sectionId}
      className="relative flex min-h-[90vh] items-center overflow-hidden"
      aria-label={content.eyebrow}
    >
      <Image
        src="/images/hero-physiotherapy-home.jpg"
        alt={content.imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest/80 via-forest/60 to-forest/30"
        aria-hidden="true"
      />

      <div className="container-main relative z-10 py-32 md:py-40">
        <div
          ref={ref}
          className={cn(
            "max-w-2xl transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-sage-200">
            {content.eyebrow}
          </p>
          <h1 className="font-display text-4xl leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            {content.title.split("\n").map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-cream/90 md:text-xl">
            {content.description}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href={contactHref} className="btn-gold w-full sm:w-auto">
              {content.primaryCta}
            </Link>
            <Link
              href={servicesHref}
              className="btn-outline-light w-full sm:w-auto"
            >
              {content.secondaryCta}
            </Link>
          </div>

          <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {content.trustItems.map((item) => (
              <li
                key={item.text}
                className="flex items-center gap-2 text-sm text-cream/90"
              >
                <Check
                  className="h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href={servicesHref}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        aria-label={content.scrollHint}
      >
        <span className="text-xs uppercase tracking-widest">{content.scrollHint}</span>
        <ChevronDown
          className="h-5 w-5 motion-safe:animate-bounce-slow"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
