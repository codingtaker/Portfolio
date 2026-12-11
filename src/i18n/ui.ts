import type { Locale } from "./config";

// UI / chrome strings (labels, buttons, section headings).
export const ui = {
  nav: {
    home: { fr: "Accueil", en: "Home" },
    about: { fr: "À propos", en: "About" },
    skills: { fr: "Compétences", en: "Skills" },
    experience: { fr: "Parcours", en: "Experience" },
    projects: { fr: "Projets", en: "Projects" },
    contact: { fr: "Contact", en: "Contact" },
    cv: { fr: "CV", en: "Resume" },
  },
  hero: {
    available: {
      fr: "🟢 Disponible pour de nouvelles opportunités",
      en: "🟢 Available for new opportunities",
    },
    portfolio: { fr: "Portfolio", en: "Portfolio" },
    contactMe: { fr: "Me contacter", en: "Contact me" },
    emailMe: { fr: "M'envoyer un e-mail", en: "Send me an email" },
  },
  about: { eyebrow: { fr: "Qui suis-je", en: "Who I am" } },
  skills: {
    eyebrow: { fr: "Ce que je maîtrise", en: "What I master" },
    title: { fr: "Compétences techniques", en: "Technical skills" },
    subtitle: {
      fr: "Les technologies que j'utilise pour concevoir, construire et livrer des produits.",
      en: "The technologies I use to design, build and ship products.",
    },
  },
  experience: {
    eyebrow: { fr: "Mon parcours", en: "My journey" },
    title: { fr: "Expérience & formation", en: "Experience & education" },
    subtitle: {
      fr: "Le chemin qui a façonné ma façon de construire.",
      en: "The path that shaped how I build.",
    },
    experienceCol: { fr: "Expérience", en: "Experience" },
    educationCol: { fr: "Formation", en: "Education" },
  },
  projects: {
    featuredEyebrow: { fr: "Sélection", en: "Selected work" },
    featuredTitle: { fr: "Projets en vedette", en: "Featured projects" },
    featuredSubtitle: {
      fr: "Synchronisés automatiquement depuis mon GitHub — toujours à jour.",
      en: "Automatically synced from my GitHub — always up to date.",
    },
    allProjects: { fr: "Tous les projets", en: "All projects" },
    pageEyebrow: { fr: "Portfolio", en: "Portfolio" },
    pageTitle: { fr: "Tous les projets", en: "All projects" },
    pageSubtitle: {
      fr: "Filtrez par technologie, domaine ou type de projet. Les nouveaux dépôts apparaissent ici automatiquement.",
      en: "Filter by technology, domain or project type. New repositories appear here automatically.",
    },
    filterBy: { fr: "Filtrer par :", en: "Filter by:" },
    technology: { fr: "Technologie", en: "Technology" },
    domain: { fr: "Domaine", en: "Domain" },
    type: { fr: "Type", en: "Type" },
    all: { fr: "Tous", en: "All" },
    search: { fr: "Rechercher un projet...", en: "Search projects..." },
    countOne: { fr: "projet", en: "project" },
    countMany: { fr: "projets", en: "projects" },
    featured: { fr: "Vedette", en: "Featured" },
    updated: { fr: "Mis à jour", en: "Updated" },
    noMatch: {
      fr: "Aucun projet ne correspond à ce filtre pour le moment.",
      en: "No projects match this filter yet.",
    },
    empty: {
      fr: "Les projets apparaîtront ici automatiquement.",
      en: "Projects will appear here automatically.",
    },
    emptyHint: {
      fr: "Renseignez NEXT_PUBLIC_GITHUB_USERNAME dans vos variables d'environnement.",
      en: "Set NEXT_PUBLIC_GITHUB_USERNAME in your environment variables.",
    },
  },
  contact: {
    eyebrow: { fr: "Discutons", en: "Let's talk" },
    title: {
      fr: "Un projet ou un poste en tête ?",
      en: "Have a project or a role in mind?",
    },
    text: {
      fr: "Je suis ouvert aux opportunités, collaborations et missions freelance. Écrivez-moi par email ou sur WhatsApp.",
      en: "I'm open to opportunities, collaborations and freelance work. Reach me by email or on WhatsApp.",
    },
    whatsapp: { fr: "Écrire sur WhatsApp", en: "Message on WhatsApp" },
    downloadCv: { fr: "Télécharger le CV", en: "Download resume" },
  },
  footer: { built: { fr: "Construit avec Next.js.", en: "Built with Next.js." } },
  common: {
    viewProjects: { fr: "Voir mes projets", en: "View my work" },
    downloadCv: { fr: "Télécharger le CV", en: "Download resume" },
    lightMode: { fr: "Mode clair", en: "Light mode" },
    darkMode: { fr: "Mode sombre", en: "Dark mode" },
  },
} as const;

type Dict = typeof ui;

/** Small helper: `t(locale).nav.home` style access via resolver. */
export function tr(value: { fr: string; en: string }, locale: Locale): string {
  return value[locale];
}

export type UiDict = Dict;
