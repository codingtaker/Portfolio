import type { DomainCategory, ProjectType } from "@/features/projects/types";
import type { L, Locale } from "./config";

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
    contactMe: { fr: "Me contacter", en: "Contact me" },
    emailMe: { fr: "M'envoyer un e-mail", en: "Send me an email" },
  },
  stats: { label: { fr: "Chiffres clés et technologies", en: "Key figures and technologies" } },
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
      fr: "Synchronisés automatiquement depuis mon GitHub, toujours à jour.",
      en: "Automatically synced from my GitHub, always up to date.",
    },
    carousel: { fr: "carrousel", en: "carousel" },
    previous: { fr: "Projet précédent", en: "Previous project" },
    next: { fr: "Projet suivant", en: "Next project" },
    demo: { fr: "Voir la démo", en: "Live demo" },
    code: { fr: "Code GitHub", en: "GitHub code" },
    exploreEyebrow: { fr: "Explorer", en: "Explore" },
    exploreTitle: { fr: "Tous mes projets", en: "All my projects" },
    showMore: { fr: "Afficher plus", en: "Show more" },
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
  },
  faq: {
    eyebrow: { fr: "Questions fréquentes", en: "Frequently asked" },
    title: { fr: "L'essentiel pour recruter", en: "Hiring essentials" },
    subtitle: {
      fr: "Des réponses rapides avant de travailler ensemble.",
      en: "Quick answers before we work together.",
    },
  },
  footer: {
    built: { fr: "Construit avec Next.js.", en: "Built with Next.js." },
    nav: { fr: "Pied de page", en: "Footer" },
    top: { fr: "Retour en haut", en: "Back to top" },
  },
  common: {
    viewProjects: { fr: "Voir mes projets", en: "View my work" },
    downloadCv: { fr: "Télécharger le CV", en: "Download resume" },
    // Commence par le texte visible du bouton (« EN » / « FR »), comme l'exige WCAG 2.5.3.
    switchLanguage: { fr: "EN, afficher le site en anglais", en: "FR, view the site in French" },
    skipToContent: { fr: "Aller au contenu", en: "Skip to content" },
    lightMode: { fr: "Mode clair", en: "Light mode" },
    darkMode: { fr: "Mode sombre", en: "Dark mode" },
  },
} as const;

/** Libellés des catégories de projets (les valeurs internes restent en anglais). */
export const domainLabels: Record<DomainCategory, L<string>> = {
  "Artificial Intelligence": { fr: "Intelligence artificielle", en: "Artificial Intelligence" },
  Education: { fr: "Éducation", en: "Education" },
  FinTech: { fr: "FinTech", en: "FinTech" },
  Business: { fr: "Business", en: "Business" },
  Productivity: { fr: "Productivité", en: "Productivity" },
  SaaS: { fr: "SaaS", en: "SaaS" },
  Healthcare: { fr: "Santé", en: "Healthcare" },
  "Data Engineering": { fr: "Data Engineering", en: "Data Engineering" },
  "Web / General": { fr: "Web / Général", en: "Web / General" },
};

export const typeLabels: Record<ProjectType, L<string>> = {
  Personal: { fr: "Personnel", en: "Personal" },
  Freelance: { fr: "Freelance", en: "Freelance" },
  "Open Source": { fr: "Open source", en: "Open source" },
  Academic: { fr: "Académique", en: "Academic" },
  Startup: { fr: "Startup", en: "Startup" },
  Professional: { fr: "Professionnel", en: "Professional" },
};

type Dict = typeof ui;

/** Small helper: `t(locale).nav.home` style access via resolver. */
export function tr(value: { fr: string; en: string }, locale: Locale): string {
  return value[locale];
}

export type UiDict = Dict;
