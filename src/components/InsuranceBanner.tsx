"use client";

import { ShieldCheck } from "lucide-react";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface InsuranceBannerProps {
  content: SiteContent["insurance"];
}

export default function InsuranceBanner({ content }: InsuranceBannerProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="border-y border-sage/20 bg-pale-green/50 py-12 md:py-16">
      <div className="container-main">
        <div
          ref={ref}
          className={cn(
            "flex flex-col items-center gap-4 text-center transition-all duration-700 ease-out md:flex-row md:gap-6 md:text-left",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-forest shadow-soft">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-xl text-forest md:text-2xl">
              {content.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
              {content.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
