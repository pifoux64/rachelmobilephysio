"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface MobileMenuProps {
  content: SiteContent;
  isOpen: boolean;
  onClose: () => void;
  contactHref: string;
}

export default function MobileMenu({
  content,
  isOpen,
  onClose,
  contactHref,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-forest/30 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-cream shadow-xl transition-transform duration-300 ease-out lg:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label={content.mainNavAria}
        hidden={!isOpen}
      >
        <div className="flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg text-forest">
              Rachel&apos;s Mobile Physio
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-forest transition-colors hover:bg-pale-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label={content.closeMenu}
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label={content.mainNavAria}>
            {content.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="rounded-md px-3 py-3 text-lg font-medium text-forest transition-colors hover:bg-pale-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto space-y-4 border-t border-sage/20 pt-6">
            <LanguageSwitcher
              locale={content.locale}
              ariaLabel={content.languageSwitcherAria}
            />
            <Link
              href={contactHref}
              onClick={onClose}
              className="btn-primary block w-full text-center"
            >
              {content.ctaButton}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
