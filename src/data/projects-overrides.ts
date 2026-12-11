import type { ProjectOverride } from "@/features/projects/types";

/**
 * Optional per-repository overrides.
 *
 * Projects sync automatically from GitHub, but here you can fine-tune how a
 * specific repo appears — nicer title, hand-written description, force it as
 * "featured", pin a live demo URL, correct its domain/type, or hide it.
 *
 * Key = the exact repository name on GitHub.
 * The best long-term approach is to add GitHub "topics" to your repos instead,
 * since the categorizer reads those automatically. Use overrides for polish.
 */
export const projectOverrides: Record<string, ProjectOverride> = {
  // Le dépôt de ce site : visible dans Projets, pas dans les vedettes.
  // Dépôts dont la description GitHub est en français : on n'ajoute que l'anglais.
  whatsAppAgent: {
    en: {
      description:
        "Android app that rings your phone like a call when an important contact writes to you on WhatsApp and you don't reply in time, even on silent and with the screen locked. 100% local, no server.",
    },
  },

  MiabeGa: {
    en: { description: "Collaborative savings platform for students and young communities." },
  },

  "Protocole-Attestp2p": {
    en: {
      description:
        "End-to-end encrypted P2P protocol in Node.js. Persistent Ed25519 identities, UDP multicast discovery, mutually authenticated X25519+HKDF handshake (SIGMA-like), XChaCha20-Poly1305 AEAD sessions with rekeying and sequence-based replay protection.",
    },
  },

  "30daysofpython": {
    en: {
      description:
        "30 days to explore one of the most popular and beginner-friendly programming languages, used in fields such as web development, data science, automation and artificial intelligence.",
    },
  },

  target_coins: {
    en: { description: "Personal finance management app." },
  },

  Portfolio: {
    excludeFromFeatured: true,
    description:
      "Le code de ce portfolio : Next.js, TypeScript et Tailwind, bilingue français / anglais, avec thème clair et sombre.",
    en: {
      description:
        "The code of this portfolio: Next.js, TypeScript and Tailwind, bilingual French / English, with light and dark themes.",
    },
  },

  "Valentine-website": {
    title: "Site de Saint-Valentin",
    description:
      "Site interactif de Saint-Valentin : carte personnalisée avec le prénom, cœurs animés et musique d'ambiance (Next.js, TypeScript, Tailwind).",
    en: {
      title: "Valentine's Day website",
      description:
        "Interactive Valentine's Day website: a card personalised with a first name, animated hearts and background music (Next.js, TypeScript, Tailwind).",
    },
  },

  "APINOV-MediaInteractive": {
    title: "APINOV MediaInteractive",
    description:
      "Plateforme média interactive pour rapprocher auditeurs et journalistes : avatars virtuels, quiz d'actualité, sondages en direct et accessibilité (sous-titres, langue des signes, langues locales). Projet d'équipe.",
    en: {
      description:
        "Interactive media platform bringing listeners and journalists closer: virtual avatars, news quizzes, live polls and accessibility (subtitles, sign language, local languages). Team project.",
    },
  },

  "App-crm": {
    title: "App CRM : Gestion de la relation client",
    description:
      "CRM pour une entreprise de vente de boîtes de fruits : gestion des clients et des contacts, suivi des commandes et des ventes, historique des échanges et tableaux de bord (Node.js, Express, EJS, MongoDB).",
    en: {
      title: "App CRM: Customer relationship management",
      description:
        "CRM for a company selling fruit boxes: customer and contact management, order and sales tracking, interaction history and dashboards (Node.js, Express, EJS, MongoDB).",
    },
  },

  intelo: {
    title: "Intelo : Gestion de stock",
    description:
      "Application web de gestion de stock en Angular : fiches articles (code, désignation, prix HT et TTC, TVA), gestion des utilisateurs et module de signature.",
    en: {
      title: "Intelo: Stock management",
      description:
        "Angular web app for stock management: item records (code, name, pre-tax and after-tax prices, VAT), user management and a signature module.",
    },
  },

  Ia_ideas: {
    title: "IA·Ideas : Idées de startups IA pour l'Afrique",
    description:
      "Plateforme communautaire pour proposer, voter et faire avancer des idées de startups où l'IA est le cœur du produit (inspirée du MEST AI Program, Accra). Auth GitHub, votes, commentaires, traduction FR/EN par IA et assistant « Développer cette idée » (Groq / Gemini).",
    en: {
      title: "IA·Ideas: AI startup ideas for Africa",
      description:
        "Community platform to propose, vote on and move forward startup ideas where AI is the core of the product (inspired by the MEST AI Program, Accra). GitHub sign-in, votes, comments, AI-powered FR/EN translation and a “Develop this idea” assistant (Groq / Gemini).",
    },
    featured: true,
    order: 1,
    domain: "Artificial Intelligence",
    type: "Open Source",
    liveUrl: "https://ia-ideas.vercel.app/",
    extraTech: ["AI / ML", "Next.js", "Database"],
  },

  Assistant_IA: {
    title: "StartupPitch AI : Assistant IA de pitch",
    description:
      "Plateforme IA open-source qui aide les entrepreneurs à transformer une idée en pitch prêt pour l'investissement (Lean Canvas, Elevator, Investor Pitch). Multi-fournisseurs LLM, bilingue, export PDF.",
    en: {
      title: "StartupPitch AI: AI pitch assistant",
      description:
        "Open-source AI platform that helps entrepreneurs turn an idea into an investor-ready pitch (Lean Canvas, Elevator, Investor Pitch). Multiple LLM providers, bilingual, PDF export.",
    },
    featured: true,
    domain: "Artificial Intelligence",
    type: "Open Source",
    liveUrl: "https://assistant-ia-phi.vercel.app",
    extraTech: ["AI / ML", "Next.js"],
  },

  chatbotLBS: {
    title: "Chatbot LBS : Assistant intelligent",
    description:
      "Chatbot intelligent pour Lomé Business School : il répond aux questions des étudiants et visiteurs 24/7 en langage naturel.",
    en: {
      title: "Chatbot LBS: Smart assistant",
      description:
        "Smart chatbot for Lomé Business School: it answers students' and visitors' questions 24/7 in natural language.",
    },
    featured: true,
    domain: "Education",
    type: "Professional",
    liveUrl: "https://chatbot-lbs.netlify.app/",
    extraTech: ["AI / ML"],
  },

  attestp2p: {
    title: "Plateforme de prêt P2P",
    description:
      "Plateforme de prêt entre particuliers (P2P) : gestion des demandes de prêt, notifications SMS (Twilio) et architecture micro-services basée sur des APIs REST.",
    en: {
      title: "P2P lending platform",
      description:
        "Peer-to-peer (P2P) lending platform: loan request management, SMS notifications (Twilio) and a micro-services architecture based on REST APIs.",
    },
    featured: true,
    domain: "FinTech",
    type: "Personal",
    extraTech: ["Node.js"],
  },

  appbook_Sqlite: {
    title: "Gestion de bibliothèque (Flutter)",
    description:
      "Application mobile de gestion de bibliothèque personnelle via des opérations CRUD, développée en Flutter avec stockage local SQLite.",
    en: {
      title: "Library management (Flutter)",
      description:
        "Mobile app to manage a personal library with CRUD operations, built with Flutter and local SQLite storage.",
    },
    featured: true,
    domain: "Productivity",
    type: "Academic",
    extraTech: ["Mobile", "Database"],
  },
};
