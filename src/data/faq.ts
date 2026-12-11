/**
 * FAQ recruteur, bilingue (FR / EN).
 * Réponses fournies par Benicio : à garder à jour (disponibilité, langues...).
 */

import type { L } from "@/i18n/config";

export interface FaqItem {
  question: L<string>;
  answer: L<string>;
}

export const faq: FaqItem[] = [
  {
    question: { fr: "Êtes-vous disponible ?", en: "Are you available?" },
    answer: {
      fr: "Oui, je peux commencer à tout moment.",
      en: "Yes, I can start at any time.",
    },
  },
  {
    question: {
      fr: "Travaillez-vous à distance ou en hybride ?",
      en: "Do you work remotely or hybrid?",
    },
    answer: {
      fr: "Oui, les deux me conviennent. J'ai déjà travaillé entièrement à distance pour LOGEX et ABT Partners.",
      en: "Yes, both work for me. I have already worked fully remotely for LOGEX and ABT Partners.",
    },
  },
  {
    question: { fr: "Quelle est votre stack préférée ?", en: "What is your preferred stack?" },
    answer: {
      fr: "Next.js pour le web et Flutter pour le mobile.",
      en: "Next.js for the web and Flutter for mobile.",
    },
  },
  {
    question: { fr: "Quelles langues parlez-vous ?", en: "Which languages do you speak?" },
    answer: {
      fr: "Français courant et anglais niveau B2.",
      en: "Fluent French and B2-level English.",
    },
  },
  {
    question: {
      fr: "Acceptez-vous des missions freelance ?",
      en: "Do you take freelance work?",
    },
    answer: {
      fr: "Oui, avec des clients de tous les pays : applications web, applications mobiles et intégration d'IA.",
      en: "Yes, with clients in any country: web apps, mobile apps and AI integration.",
    },
  },
];
