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
  Portfolio: {
    excludeFromFeatured: true,
    description:
      "Le code de ce portfolio : Next.js, TypeScript et Tailwind, bilingue français / anglais, avec thème clair et sombre.",
  },

  "Valentine-website": {
    title: "Site de Saint-Valentin",
    description:
      "Site interactif de Saint-Valentin : carte personnalisée avec le prénom, cœurs animés et musique d'ambiance (Next.js, TypeScript, Tailwind).",
  },

  "APINOV-MediaInteractive": {
    title: "APINOV MediaInteractive",
    description:
      "Plateforme média interactive pour rapprocher auditeurs et journalistes : avatars virtuels, quiz d'actualité, sondages en direct et accessibilité (sous-titres, langue des signes, langues locales). Projet d'équipe.",
  },

  "App-crm": {
    title: "App CRM : Gestion de la relation client",
    description:
      "CRM pour une entreprise de vente de boîtes de fruits : gestion des clients et des contacts, suivi des commandes et des ventes, historique des échanges et tableaux de bord (Node.js, Express, EJS, MongoDB).",
  },

  intelo: {
    title: "Intelo : Gestion de stock",
    description:
      "Application web de gestion de stock en Angular : fiches articles (code, désignation, prix HT et TTC, TVA), gestion des utilisateurs et module de signature.",
  },

  Ia_ideas: {
    title: "IA·Ideas : Idées de startups IA pour l'Afrique",
    description:
      "Plateforme communautaire pour proposer, voter et faire avancer des idées de startups où l'IA est le cœur du produit (inspirée du MEST AI Program, Accra). Auth GitHub, votes, commentaires, traduction FR/EN par IA et assistant « Développer cette idée » (Groq / Gemini).",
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
    featured: true,
    domain: "FinTech",
    type: "Personal",
    extraTech: ["Node.js"],
  },

  appbook_Sqlite: {
    title: "Gestion de bibliothèque (Flutter)",
    description:
      "Application mobile de gestion de bibliothèque personnelle via des opérations CRUD, développée en Flutter avec stockage local SQLite.",
    featured: true,
    domain: "Productivity",
    type: "Academic",
    extraTech: ["Mobile", "Database"],
  },
};
