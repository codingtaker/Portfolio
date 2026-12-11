/**
 * Compétences techniques — regroupées par catégorie, sans niveaux.
 * Bilingue (FR / EN). `icon` = nom d'icône lucide (voir SkillPanels.tsx).
 */

import type { L } from "@/i18n/config";

export interface SkillGroup {
  category: L<string>;
  icon: string;
  skills: L<string[]>;
}

export const skillGroups: SkillGroup[] = [
  {
    category: { fr: "IA & Intégration", en: "AI & Integration" },
    icon: "brain",
    skills: {
      fr: [
        "Intégration d'IA",
        "Chatbots",
        "Assistants vocaux (Vapi)",
        "LLM & OpenAI",
        "Prompt engineering",
      ],
      en: [
        "AI integration",
        "Chatbots",
        "Voice assistants (Vapi)",
        "LLM & OpenAI",
        "Prompt engineering",
      ],
    },
  },
  {
    category: { fr: "Frontend", en: "Frontend" },
    icon: "layout",
    skills: {
      fr: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS"],
      en: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS"],
    },
  },
  {
    category: { fr: "Backend", en: "Backend" },
    icon: "server",
    skills: {
      fr: ["Node.js", "Express", "Python", "API REST", "Modélisation de BDD"],
      en: ["Node.js", "Express", "Python", "REST APIs", "Database Design"],
    },
  },
  {
    category: { fr: "Mobile & Data", en: "Mobile & Data" },
    icon: "smartphone",
    skills: {
      fr: ["Flutter", "SQLite", "PowerBI", "Excel / Analyse"],
      en: ["Flutter", "SQLite", "PowerBI", "Excel / Analytics"],
    },
  },
  {
    category: { fr: "Outils & Design", en: "Tools & Design" },
    icon: "pen-tool",
    skills: {
      fr: ["Git & GitHub", "Figma", "Photoshop", "VS Code"],
      en: ["Git & GitHub", "Figma", "Photoshop", "VS Code"],
    },
  },
];

// Technos qui défilent sous le hero (identiques dans les deux langues).
export const techStack: string[] = [
  "TypeScript",
  "JavaScript",
  "Python",
  "React.js",
  "Next.js",
  "Express",
  "Flutter",
  "Node.js",
  "PowerBI",
  "Git",
  "Figma",
];
