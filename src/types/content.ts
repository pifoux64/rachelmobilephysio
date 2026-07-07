export type Locale = "fr" | "en";

export interface NavigationItem {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface TrustItem {
  text: string;
}

export interface IntroBenefit {
  text: string;
  icon: string;
}

export interface ContactFormLabels {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  preferredContact: string;
  preferredContactOptions: {
    phone: string;
    email: string;
    either: string;
  };
  message: string;
  messagePlaceholder: string;
  consent: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successMessage: string;
  errors: {
    nameRequired: string;
    emailRequired: string;
    emailInvalid: string;
    phoneRequired: string;
    messageRequired: string;
    consentRequired: string;
    generic: string;
  };
  honeypotLabel: string;
}

export interface SiteMetadata {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    locale: string;
    alternateLocale: string;
  };
}

export interface SiteContent {
  locale: Locale;
  alternateLocale: Locale;
  alternatePath: string;
  metadata: SiteMetadata;
  skipToContent: string;
  openMenu: string;
  closeMenu: string;
  mainNavAria: string;
  languageSwitcherAria: string;
  navigation: NavigationItem[];
  ctaButton: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: TrustItem[];
    scrollHint: string;
    imageAlt: string;
  };
  introduction: {
    title: string;
    description: string;
    benefits: IntroBenefit[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    quote: string;
    badge: string;
    imageAlt: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: Service[];
  };
  benefits: {
    title: string;
    items: Benefit[];
    imageAlt: string;
  };
  process: {
    eyebrow: string;
    title: string;
    steps: ProcessStep[];
  };
  insurance: {
    title: string;
    description: string;
  };
  contact: {
    title: string;
    description: string;
    businessName: string;
    phone: string;
    phoneDisplay: string;
    email: string;
    website: string;
    serviceArea: string;
    phoneAria: string;
    emailAria: string;
    websiteAria: string;
  };
  contactForm: ContactFormLabels;
  footer: {
    tagline: string;
    links: NavigationItem[];
    privacyPolicy: string;
    disclaimer: string;
    copyright: string;
  };
  structuredData: {
    name: string;
    description: string;
    telephone: string;
    email: string;
    url: string;
    areaServed: string;
  };
}
