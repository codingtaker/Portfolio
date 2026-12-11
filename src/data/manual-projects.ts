import type { Project } from "@/features/projects/types";

/**
 * Projets manuels — pour les réalisations qui ne sont PAS sur GitHub
 * (ex. assistants vocaux déployés sur une plateforme externe).
 * Ils sont fusionnés avec les projets GitHub dans la vitrine.
 *
 * Pour un projet qui EST sur GitHub, ne rien mettre ici :
 * utilisez plutôt src/data/projects-overrides.ts.
 */

const now = new Date().toISOString();

export const manualProjects: Project[] = [
  {
    id: -1,
    name: "alexa-assurance",
    title: "AlexaAssurance : Assistante vocale IA",
    description:
      "Assistante vocale IA pour le secteur de l'assurance : elle répond aux appels, renseigne les clients et qualifie les demandes en langage naturel (Vapi).",
    en: {
      title: "AlexaAssurance: AI voice assistant",
      description:
        "AI voice assistant for the insurance sector: it answers calls, informs customers and qualifies requests in natural language (Vapi).",
    },
    repoUrl: null,
    liveUrl:
      "https://vapi.ai?demo=true&shareKey=4a092543-ade8-4187-a58a-c54560ba3e8e&assistantId=c1183041-67e2-4064-a679-add1c8e1f0fb",
    previewUrl: null,
    language: null,
    topics: ["ai", "voice", "vapi", "insurance"],
    stars: 0,
    forks: 0,
    updatedAt: now,
    createdAt: "2025-06-01T00:00:00.000Z", // juin 2025 (jour approximatif)
    featured: true,
    order: 10,
    tech: ["AI / ML"],
    domain: "FinTech",
    type: "Freelance",
  },
  {
    id: -2,
    name: "pauline-receptionniste-corndgood",
    title: "Pauline v1 : Réceptionniste vocale IA (CorndGood)",
    description:
      "Réceptionniste vocale IA pour CorndGood : accueil téléphonique automatisé, prise d'informations et orientation des appels en langage naturel (Vapi).",
    en: {
      title: "Pauline v1: AI voice receptionist (CorndGood)",
      description:
        "AI voice receptionist for CorndGood: automated phone reception, information gathering and call routing in natural language (Vapi).",
    },
    repoUrl: null,
    liveUrl:
      "https://vapi.ai?demo=true&shareKey=4a092543-ade8-4187-a58a-c54560ba3e8e&assistantId=fe4ac15b-c4f3-4b4a-8a65-bb0d793d9779",
    previewUrl: null,
    language: null,
    topics: ["ai", "voice", "vapi", "receptionist"],
    stars: 0,
    forks: 0,
    updatedAt: now,
    createdAt: "2024-01-01T00:00:00.000Z", // 2024 (mois inconnu)
    featured: true,
    order: 11,
    tech: ["AI / ML"],
    domain: "Business",
    type: "Freelance",
  },
];
