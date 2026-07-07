import type { SiteContent } from "@/types/content";

const contentEn: SiteContent = {
  locale: "en",
  alternateLocale: "fr",
  alternatePath: "/",
  metadata: {
    title: "Rachel's Mobile Physio | In-Home Physiotherapy in Montreal",
    description:
      "Personalized in-home physiotherapy for adults and seniors in Montreal and the South Shore. Improve your mobility, safety and independence.",
    openGraph: {
      title: "Rachel's Mobile Physio | In-Home Physiotherapy in Montreal",
      description:
        "Personalized in-home physiotherapy for adults and seniors in Montreal and the South Shore.",
      locale: "en_CA",
      alternateLocale: "fr_CA",
    },
  },
  skipToContent: "Skip to content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  mainNavAria: "Main navigation",
  languageSwitcherAria: "Choose language",
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Benefits", href: "#benefits" },
    { label: "Contact", href: "#contact" },
  ],
  ctaButton: "Book a free consultation",
  hero: {
    eyebrow: "In-home physiotherapy in Montreal",
    title: "Feel stronger.\nLive better in the comfort of your home.",
    subtitle: "",
    description:
      "Personalized physiotherapy treatments delivered directly to your home, helping adults and seniors recover safely, improve their mobility and maintain their independence.",
    primaryCta: "Book a free 15-minute consultation",
    secondaryCta: "Discover my services",
    trustItems: [
      { text: "Over 15 years of experience" },
      { text: "Personalized in-home treatments" },
      { text: "Covered by most insurance providers" },
    ],
    scrollHint: "Scroll down",
    imageAlt:
      "Physiotherapist guiding an adult through mobility exercises in a bright living room",
  },
  introduction: {
    title: "Physiotherapy that comes to you",
    description:
      "Receive professional, hands-on physiotherapy without the stress of travelling to a clinic. Every treatment is adapted to your condition, your goals and your home environment.",
    benefits: [
      { text: "Personalized care", icon: "user-check" },
      { text: "Familiar environment", icon: "home" },
      { text: "Greater independence", icon: "trending-up" },
    ],
  },
  about: {
    eyebrow: "About me",
    title: "Personalized care built around your daily life",
    paragraphs: [
      "With over 15 years of experience as a physiotherapist, I help adults and seniors stay mobile, safe and independent in their daily lives.",
      "I provide personalized physiotherapy in the comfort of your home. Treatments include hands-on therapy, balance training and guided exercises tailored to your needs and abilities.",
      "Whether you're recovering from surgery, feeling unsteady on your feet or dealing with ongoing pain, I'm here to help you move with confidence and continue doing the things you enjoy.",
    ],
    quote:
      "My goal is to help you feel more confident in your movements and regain as much independence as possible.",
    badge: "15+ years of experience",
    imageAlt:
      "Rachel, physiotherapist, smiling in a bright and natural setting",
  },
  services: {
    eyebrow: "How I can help",
    title: "Physiotherapy adapted to your needs",
    description:
      "Every treatment plan begins with an evaluation of your mobility, your environment and your personal goals.",
    items: [
      {
        title: "Post-operative recovery",
        description:
          "Personalized rehabilitation following surgery to help restore movement, strength and confidence.",
        icon: "activity",
      },
      {
        title: "Musculoskeletal conditions",
        description:
          "Treatment for knee, back, neck and other joint or muscle-related pain.",
        icon: "bone",
      },
      {
        title: "Reduced mobility and balance",
        description:
          "Exercises and hands-on treatments designed to improve mobility, function and balance.",
        icon: "footprints",
      },
      {
        title: "Fall prevention",
        description:
          "Practical strategies and exercises to reduce the risk of falls and improve safety at home.",
        icon: "shield",
      },
      {
        title: "Recovery after illness or hospitalization",
        description:
          "Support for rebuilding strength, endurance and independence following illness or a hospital stay.",
        icon: "heart-pulse",
      },
      {
        title: "Neurological conditions",
        description:
          "Adapted physiotherapy for individuals living with neurological disorders affecting movement and function.",
        icon: "brain",
      },
    ],
  },
  benefits: {
    title: "Why choose in-home physiotherapy?",
    items: [
      {
        title: "Faster recovery in a familiar environment",
        description:
          "Being treated at home allows exercises and recommendations to be adapted to your actual daily environment.",
      },
      {
        title: "Reduced exposure to contagious illnesses",
        description:
          "Avoid unnecessary time in waiting rooms and reduce contact with other patients.",
      },
      {
        title: "Greater independence",
        description:
          "Treatments focus on movements and activities that matter in your everyday life.",
      },
      {
        title: "Improved confidence",
        description:
          "Practice mobility and balance exercises directly in the environment where you use them.",
      },
      {
        title: "Convenience and comfort",
        description:
          "No need to organize transportation or travel while experiencing pain or reduced mobility.",
      },
    ],
    imageAlt:
      "In-home physiotherapy session in a comfortable, bright living room",
  },
  process: {
    eyebrow: "Getting started",
    title: "Simple, personalized and convenient",
    steps: [
      {
        number: 1,
        title: "Free consultation",
        description:
          "Schedule a free 15-minute phone consultation to discuss your situation and determine whether in-home physiotherapy is right for you.",
      },
      {
        number: 2,
        title: "Initial assessment",
        description:
          "Rachel evaluates your mobility, symptoms, environment and personal goals during the first visit.",
      },
      {
        number: 3,
        title: "Personalized treatment",
        description:
          "Receive hands-on therapy and guided exercises designed specifically for your needs and progress.",
      },
    ],
  },
  insurance: {
    title: "In-home physiotherapy may be covered by your insurance provider.",
    description:
      "A receipt can be provided for eligible physiotherapy services. Contact your insurance provider to confirm the details of your coverage.",
  },
  contact: {
    title: "Ready to move with more confidence?",
    description:
      "Schedule a free 15-minute phone consultation to discuss your needs and learn how in-home physiotherapy can help.",
    businessName: "Rachel's Mobile Physio",
    phone: "+14386864317",
    phoneDisplay: "+1 438-686-4317",
    email: "rachelmobilephysio@gmail.com",
    website: "rachelmobilephysio.ca",
    serviceArea: "Serving the Island of Montreal and the South Shore",
    phoneAria: "Call Rachel's Mobile Physio",
    emailAria: "Email Rachel's Mobile Physio",
    websiteAria: "Visit rachelmobilephysio.ca",
  },
  contactForm: {
    name: "Full name",
    namePlaceholder: "Your full name",
    email: "Email",
    emailPlaceholder: "you@email.com",
    phone: "Phone number",
    phonePlaceholder: "514-000-0000",
    preferredContact: "Preferred method of contact",
    preferredContactOptions: {
      phone: "Phone",
      email: "Email",
      either: "Either",
    },
    message: "How can I help?",
    messagePlaceholder: "Briefly describe your situation or questions…",
    consent:
      "I agree to be contacted regarding my request. Please do not include confidential medical information in this form.",
    submit: "Submit",
    submitting: "Sending…",
    successTitle: "Message sent",
    successMessage: "Thank you for your message. Rachel will be in touch shortly.",
    errors: {
      nameRequired: "Please enter your full name.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      phoneRequired: "Please enter your phone number.",
      messageRequired: "Please describe how we can help.",
      consentRequired: "Please agree to be contacted.",
      generic: "Something went wrong. Please try again.",
    },
    honeypotLabel: "Do not fill this field",
  },
  footer: {
    tagline: "In-home physiotherapy serving Montreal and the South Shore.",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
    privacyPolicy: "Privacy Policy",
    disclaimer:
      "This website provides general information and does not replace medical advice or emergency services.",
    copyright: "All rights reserved.",
  },
  structuredData: {
    name: "Rachel's Mobile Physio",
    description:
      "Personalized in-home physiotherapy for adults and seniors in Montreal and the South Shore.",
    telephone: "+1-438-686-4317",
    email: "rachelmobilephysio@gmail.com",
    url: "https://rachelmobilephysio.ca/en",
    areaServed: "Island of Montreal and South Shore, Quebec, Canada",
  },
};

export default contentEn;
