/**
 * Parcours professionnel + formation — bilingue (FR / EN).
 * Ordre : du plus récent au plus ancien.
 */

import type { L } from "@/i18n/config";

export interface TimelineItem {
  title: L<string>;
  organization: string;
  period: L<string>;
  description: L<string>;
  tags?: L<string[]>;
}

export const experience: TimelineItem[] = [
  {
    title: { fr: "Social Media Analyst", en: "Social Media Analyst" },
    organization: "LOGEX · Full Remote — Lomé, Togo",
    period: { fr: "Août 2025 — Sept. 2025", en: "Aug 2025 — Sep 2025" },
    description: {
      fr: "Audit des performances social media (engagement, contenus, formats), benchmark concurrentiel et analyse SWOT, création de dashboards Excel et recommandations stratégiques pour améliorer visibilité et conversion.",
      en: "Social media performance audit (engagement, content, formats), competitive benchmark and SWOT analysis, Excel dashboards and strategic recommendations to improve visibility and conversion.",
    },
    tags: {
      fr: ["Analyse de données", "Excel", "Stratégie digitale"],
      en: ["Data analysis", "Excel", "Digital strategy"],
    },
  },
  {
    title: { fr: "Développeur Frontend", en: "Frontend Developer" },
    organization: "ABT Partners · Full Remote — Lomé, Togo",
    period: { fr: "Nov. 2024 — Juin 2025", en: "Nov 2024 — Jun 2025" },
    description: {
      fr: "Développement de l'interface utilisateur (design des projets) et intégration des APIs au frontend.",
      en: "Building the user interface (project design) and integrating APIs into the frontend.",
    },
    tags: { fr: ["React.js", "UI", "API REST"], en: ["React.js", "UI", "REST APIs"] },
  },
  {
    title: { fr: "Formateur Bénévole", en: "Volunteer Instructor" },
    organization: "Lomé Business School — Lomé, Togo",
    period: { fr: "Mars 2025 — Avril 2025", en: "Mar 2025 — Apr 2025" },
    description: {
      fr: "Cours « M'lõn Code » aux étudiants en Bachelor (Management 1 & 2) : initiation au HTML & CSS.",
      en: "« M'lõn Code » classes for Bachelor students (Management 1 & 2): introduction to HTML & CSS.",
    },
    tags: {
      fr: ["Formation", "HTML", "CSS"],
      en: ["Teaching", "HTML", "CSS"],
    },
  },
  {
    title: { fr: "Développeur / Testeur Logiciel", en: "Software Developer / Tester" },
    organization: "Agence Togo Digital — Lomé, Togo",
    period: { fr: "Août 2023 — Juil. 2024", en: "Aug 2023 — Jul 2024" },
    description: {
      fr: "Appropriation des procédures de test, exécution et documentation des tests, et développement d'applications.",
      en: "Learning test procedures, executing and documenting tests, and developing applications.",
    },
    tags: { fr: ["Développement", "Tests", "QA"], en: ["Development", "Testing", "QA"] },
  },
];

export const education: TimelineItem[] = [
  {
    title: {
      fr: "Formation continue — Développement & Data",
      en: "Continuous learning — Development & Data",
    },
    organization: "Autodidacte · Microsoft Learn",
    period: { fr: "2023 — Présent", en: "2023 — Present" },
    description: {
      fr: "Montée en compétences par projets pratiques et parcours Microsoft Learn (Fabric, GitHub Copilot, Data & IA). Évolution progressive vers la Data Engineering.",
      en: "Skill-building through hands-on projects and Microsoft Learn paths (Fabric, GitHub Copilot, Data & AI). Progressive move toward Data Engineering.",
    },
    tags: { fr: ["Data", "IA", "Web"], en: ["Data", "AI", "Web"] },
  },
  {
    title: { fr: "Licence en Informatique", en: "Bachelor's in Computer Science" },
    organization: "Lomé Business School — Lomé, Togo",
    period: { fr: "2022 — 2025", en: "2022 — 2025" },
    description: {
      fr: "Formation en développement web et mobile, systèmes d'information, bases de données, intelligence artificielle et gestion de projets.",
      en: "Training in web and mobile development, information systems, databases, artificial intelligence and project management.",
    },
    tags: {
      fr: ["Développement", "IA", "Données", "Gestion de projets"],
      en: ["Development", "AI", "Data", "Project management"],
    },
  },
];
