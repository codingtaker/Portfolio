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
    liveUrl: "https://github-production-user-asset-6210df.s3.amazonaws.com/135565779/406744230-74a587dd-91dc-4efe-8086-77b0b0be1369.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAVCODYLSA53PQK4ZA%2F20260718%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260718T110415Z&X-Amz-Expires=300&X-Amz-Signature=ac7c52ae32e41345c9c18f2933e7c9631e13b85c4e85582eff7c565a73da7098&X-Amz-SignedHeaders=host&response-content-type=video%2Fmp4",
    extraTech: ["Mobile"],
  },
};
