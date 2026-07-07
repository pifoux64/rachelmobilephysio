"use client";

import DynamicIcon from "@/components/DynamicIcon";
import { useScrollAnimation } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface IntroductionProps {
  content: SiteContent["introduction"];
}

export default function Introduction({ content }: IntroductionProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-cream">
      <div className="container-main">
        <div
          ref={ref}
          className={cn(
            "mx-auto max-w-3xl text-center transition-all duration-700 ease-out",
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
          )}
        >
          <h2 className="font-display text-3xl leading-tight text-forest md:text-4xl lg:text-[2.75rem]">
            {content.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-text-secondary">
            {content.description}
          </p>

          <ul className="mt-12 grid gap-8 sm:grid-cols-3">
            {content.benefits.map((benefit) => (
              <li
                key={benefit.text}
                className="flex flex-col items-center gap-3"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pale-green text-forest">
                  <DynamicIcon name={benefit.icon} className="h-6 w-6" />
                </div>
                <span className="font-medium text-forest">{benefit.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
