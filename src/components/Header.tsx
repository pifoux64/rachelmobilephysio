"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import MobileMenu from "@/components/MobileMenu";
import { useScrolled } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types/content";

interface HeaderProps {
  content: SiteContent;
  contactHref: string;
}

export default function Header({ content, contactHref }: HeaderProps) {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-cream/95 shadow-sm backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div className="container-main flex h-18 items-center justify-between gap-4 py-4">
          <Link
            href={content.navigation[0].href}
            className="font-display text-lg text-forest transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:text-xl"
          >
            Rachel&apos;s Mobile Physio
          </Link>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label={content.mainNavAria}
          >
            {content.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-text-primary transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden lg:block">
              <LanguageSwitcher
                locale={content.locale}
                ariaLabel={content.languageSwitcherAria}
              />
            </div>
            <Link
              href={contactHref}
              className="btn-primary hidden text-sm lg:inline-flex"
            >
              {content.ctaButton}
            </Link>
            <button
              type="button"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-md text-forest transition-colors hover:bg-pale-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={content.openMenu}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        content={content}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        contactHref={contactHref}
      />
    </>
  );
}
