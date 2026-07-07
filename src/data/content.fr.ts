import type { SiteContent } from "@/types/content";

const contentFr: SiteContent = {
  locale: "fr",
  alternateLocale: "en",
  alternatePath: "/en",
  metadata: {
    title: "Rachel's Mobile Physio | Physiothérapie à domicile à Montréal",
    description:
      "Services personnalisés de physiothérapie à domicile pour les adultes et les personnes âgées à Montréal et sur la Rive-Sud. Améliorez votre mobilité, votre sécurité et votre autonomie.",
    openGraph: {
      title: "Rachel's Mobile Physio | Physiothérapie à domicile à Montréal",
      description:
        "Services personnalisés de physiothérapie à domicile pour les adultes et les personnes âgées à Montréal et sur la Rive-Sud.",
      locale: "fr_CA",
      alternateLocale: "en_CA",
    },
  },
  skipToContent: "Aller au contenu",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  mainNavAria: "Navigation principale",
  languageSwitcherAria: "Choisir la langue",
  navigation: [
    { label: "Accueil", href: "#accueil" },
    { label: "À propos", href: "#a-propos" },
    { label: "Services", href: "#services" },
    { label: "Avantages", href: "#avantages" },
    { label: "Contact", href: "#contact" },
  ],
  ctaButton: "Réserver une consultation gratuite",
  hero: {
    eyebrow: "Physiothérapie à domicile à Montréal",
    title: "Retrouvez votre force.\nVivez mieux dans le confort de votre domicile.",
    subtitle: "",
    description:
      "Des traitements personnalisés de physiothérapie directement chez vous pour vous aider à récupérer en toute sécurité, améliorer votre mobilité et maintenir votre autonomie.",
    primaryCta: "Réserver une consultation gratuite de 15 minutes",
    secondaryCta: "Découvrir les services",
    trustItems: [
      { text: "Plus de 15 ans d'expérience" },
      { text: "Traitements personnalisés à domicile" },
      { text: "Services couverts par la majorité des assurances" },
    ],
    scrollHint: "Faire défiler",
    imageAlt:
      "Physiothérapeute accompagnant un adulte lors d'exercices de mobilité dans un salon lumineux",
  },
  introduction: {
    title: "La physiothérapie qui vient à vous",
    description:
      "Recevez des soins professionnels et personnalisés sans le stress de devoir vous déplacer en clinique. Chaque traitement est adapté à votre condition, à vos objectifs et à votre environnement quotidien.",
    benefits: [
      { text: "Soins personnalisés", icon: "user-check" },
      { text: "Environnement familier", icon: "home" },
      { text: "Plus grande autonomie", icon: "trending-up" },
    ],
  },
  about: {
    eyebrow: "À propos",
    title: "Des soins personnalisés adaptés à votre quotidien",
    paragraphs: [
      "Avec plus de 15 ans d'expérience comme physiothérapeute, j'aide les adultes et les personnes âgées à demeurer mobiles, en sécurité et autonomes dans leur vie quotidienne.",
      "J'offre des traitements personnalisés de physiothérapie dans le confort de votre domicile. Les traitements peuvent inclure de la thérapie manuelle, des exercices d'équilibre et des exercices guidés adaptés à vos besoins et à vos capacités.",
      "Que vous soyez en récupération après une chirurgie, que vous vous sentiez moins stable sur vos pieds ou que vous viviez avec des douleurs persistantes, je suis là pour vous aider à bouger avec plus de confiance et à continuer de faire les activités qui vous tiennent à cœur.",
    ],
    quote:
      "Mon objectif est de vous aider à retrouver confiance dans vos mouvements et à regagner le plus d'autonomie possible.",
    badge: "Plus de 15 ans d'expérience",
    imageAlt:
      "Rachel, physiothérapeute, souriante dans un environnement lumineux et naturel",
  },
  services: {
    eyebrow: "Comment je peux vous aider",
    title: "Une physiothérapie adaptée à vos besoins",
    description:
      "Chaque plan de traitement commence par une évaluation de votre mobilité, de votre environnement et de vos objectifs personnels.",
    items: [
      {
        title: "Récupération postopératoire",
        description:
          "Rééducation personnalisée après une chirurgie afin de retrouver progressivement mobilité, force et confiance.",
        icon: "activity",
      },
      {
        title: "Douleurs musculosquelettiques",
        description:
          "Traitement des douleurs au genou, au dos, au cou ainsi que des douleurs musculaires et articulaires.",
        icon: "bone",
      },
      {
        title: "Mobilité réduite et équilibre",
        description:
          "Exercices et traitements manuels visant à améliorer la mobilité, les capacités fonctionnelles et l'équilibre.",
        icon: "footprints",
      },
      {
        title: "Prévention des chutes",
        description:
          "Stratégies pratiques et exercices pour réduire les risques de chute et améliorer la sécurité à domicile.",
        icon: "shield",
      },
      {
        title: "Récupération après une maladie ou une hospitalisation",
        description:
          "Accompagnement pour retrouver force, endurance et autonomie après une maladie ou un séjour à l'hôpital.",
        icon: "heart-pulse",
      },
      {
        title: "Conditions neurologiques",
        description:
          "Physiothérapie adaptée aux personnes vivant avec des troubles neurologiques affectant les mouvements et les capacités fonctionnelles.",
        icon: "brain",
      },
    ],
  },
  benefits: {
    title: "Pourquoi choisir la physiothérapie à domicile?",
    items: [
      {
        title: "Récupération dans un environnement familier",
        description:
          "Les exercices et recommandations peuvent être directement adaptés à votre environnement quotidien.",
      },
      {
        title: "Réduction de l'exposition aux infections",
        description:
          "Évitez les déplacements et le temps passé dans les salles d'attente.",
      },
      {
        title: "Plus grande autonomie",
        description:
          "Les traitements sont axés sur les mouvements et les activités qui comptent dans votre vie quotidienne.",
      },
      {
        title: "Amélioration de la confiance",
        description:
          "Pratiquez les exercices de mobilité et d'équilibre directement dans l'environnement où vous les utilisez.",
      },
      {
        title: "Confort et simplicité",
        description:
          "Aucun transport à organiser lorsque vous vivez avec de la douleur ou une mobilité réduite.",
      },
    ],
    imageAlt:
      "Séance de physiothérapie à domicile dans un salon confortable et lumineux",
  },
  process: {
    eyebrow: "Pour commencer",
    title: "Simple, personnalisé et pratique",
    steps: [
      {
        number: 1,
        title: "Consultation gratuite",
        description:
          "Planifiez une consultation téléphonique gratuite de 15 minutes pour discuter de votre situation et déterminer si la physiothérapie à domicile correspond à vos besoins.",
      },
      {
        number: 2,
        title: "Évaluation initiale",
        description:
          "Rachel évalue votre mobilité, vos symptômes, votre environnement et vos objectifs personnels lors de la première visite.",
      },
      {
        number: 3,
        title: "Traitement personnalisé",
        description:
          "Recevez des traitements manuels et des exercices guidés adaptés à vos besoins et à votre progression.",
      },
    ],
  },
  insurance: {
    title: "La physiothérapie à domicile peut être couverte par votre assurance.",
    description:
      "Un reçu peut être remis pour les services admissibles de physiothérapie. Communiquez avec votre assureur pour confirmer les détails de votre couverture.",
  },
  contact: {
    title: "Prêt à bouger avec plus de confiance?",
    description:
      "Planifiez une consultation téléphonique gratuite de 15 minutes pour discuter de vos besoins et découvrir comment la physiothérapie à domicile peut vous aider.",
    businessName: "Rachel's Mobile Physio",
    phone: "+14386864317",
    phoneDisplay: "+1 438-686-4317",
    email: "rachelmobilephysio@gmail.com",
    website: "rachelmobilephysio.ca",
    serviceArea: "Île de Montréal et Rive-Sud",
    phoneAria: "Appeler Rachel's Mobile Physio",
    emailAria: "Envoyer un courriel à Rachel's Mobile Physio",
    websiteAria: "Visiter le site rachelmobilephysio.ca",
  },
  contactForm: {
    name: "Nom complet",
    namePlaceholder: "Votre nom complet",
    email: "Courriel",
    emailPlaceholder: "votre@courriel.com",
    phone: "Numéro de téléphone",
    phonePlaceholder: "514-000-0000",
    preferredContact: "Méthode de contact préférée",
    preferredContactOptions: {
      phone: "Téléphone",
      email: "Courriel",
      either: "Peu importe",
    },
    message: "Comment puis-je vous aider?",
    messagePlaceholder: "Décrivez brièvement votre situation ou vos questions…",
    consent:
      "J'accepte d'être contacté au sujet de ma demande. Veuillez ne pas inclure d'informations médicales confidentielles dans ce formulaire.",
    submit: "Envoyer",
    submitting: "Envoi en cours…",
    successTitle: "Message envoyé",
    successMessage:
      "Merci pour votre message. Rachel vous contactera sous peu.",
    errors: {
      nameRequired: "Veuillez entrer votre nom complet.",
      emailRequired: "Veuillez entrer votre courriel.",
      emailInvalid: "Veuillez entrer un courriel valide.",
      phoneRequired: "Veuillez entrer votre numéro de téléphone.",
      messageRequired: "Veuillez décrire comment nous pouvons vous aider.",
      consentRequired: "Veuillez accepter d'être contacté.",
      generic: "Une erreur est survenue. Veuillez réessayer.",
    },
    honeypotLabel: "Ne pas remplir ce champ",
  },
  footer: {
    tagline:
      "Physiothérapie à domicile sur l'île de Montréal et la Rive-Sud.",
    links: [
      { label: "Accueil", href: "#accueil" },
      { label: "À propos", href: "#a-propos" },
      { label: "Services", href: "#services" },
      { label: "Contact", href: "#contact" },
    ],
    privacyPolicy: "Politique de confidentialité",
    disclaimer:
      "Ce site fournit des informations générales et ne remplace pas un avis médical ni les services d'urgence.",
    copyright: "Tous droits réservés.",
  },
  structuredData: {
    name: "Rachel's Mobile Physio",
    description:
      "Services personnalisés de physiothérapie à domicile pour les adultes et les personnes âgées à Montréal et sur la Rive-Sud.",
    telephone: "+1-438-686-4317",
    email: "rachelmobilephysio@gmail.com",
    url: "https://rachelmobilephysio.ca",
    areaServed: "Île de Montréal et Rive-Sud, Québec, Canada",
  },
};

export default contentFr;
