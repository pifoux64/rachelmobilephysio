"use client";

import SectionHeading from "@/components/SectionHeading";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface ProcessProps {
  content: SiteContent["process"];
}

export default function Process({ content }: ProcessProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
        />

        <div
          ref={ref}
          className={cn(
            "relative transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <div
            className="absolute left-8 top-8 hidden h-[calc(100%-4rem)] w-px bg-sage/30 lg:block"
            aria-hidden="true"
            style={{ left: "calc(16.666% - 1px)" }}
          />

          <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {content.steps.map((step, index) => (
              <li key={step.number} className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                <div className="relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-forest font-display text-2xl text-white shadow-soft">
                  {step.number}
                </div>
                {index < content.steps.length - 1 && (
                  <div
                    className="absolute left-1/2 top-8 hidden h-px w-full -translate-y-1/2 bg-sage/30 lg:block"
                    style={{ left: "50%", width: "calc(100% + 2rem)" }}
                    aria-hidden="true"
                  />
                )}
                <h3 className="font-display text-xl text-forest">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
