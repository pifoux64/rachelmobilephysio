import Link from "next/link";
import type { SiteContent } from "@/types/content";

interface FooterProps {
  content: SiteContent["footer"];
  businessName: string;
  privacyHref: string;
}

export default function Footer({
  content,
  businessName,
  privacyHref,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sage/20 bg-cream py-12 md:py-16">
      <div className="container-main">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-xl text-forest">{businessName}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {content.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2">
              {content.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-text-secondary transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={privacyHref}
                  className="inline-flex min-h-11 items-center text-sm text-text-secondary transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {content.privacyPolicy}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-2 lg:col-span-1">
            <p className="text-xs leading-relaxed text-text-secondary">
              {content.disclaimer}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-sage/20 pt-6">
          <p className="text-center text-xs text-text-secondary">
            &copy; {year} {businessName}. {content.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
