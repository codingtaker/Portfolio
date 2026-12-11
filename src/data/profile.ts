/**
 * ============================================================
 *  PROFIL — contenu bilingue (FR / EN) de Benicio ALLAGLO.
 *  Chaque texte traduit est un objet { fr, en }.
 *  Modifiable librement ; gardez les deux langues à jour.
 * ============================================================
 */

import type { L } from "@/i18n/config";

export interface Service {
  title: L<string>;
  description: L<string>;
  icon: string;
}

export const profile = {
  // --- Identité (non traduit) ---
  name: "Benicio ALLAGLO",
  firstName: "Benicio",
  location: "Lomé, Togo",
  email: "benicioallaglo@gmail.com",
  phone: "+228 70 51 88 57 / +233 54 784 7766",
  whatsapp: "22870518857", // format international sans + ni espaces (pour wa.me)
  resumeUrl: "/resume-fr.pdf", // fallback (version FR)
  // CV selon la langue : FR → /resume-fr.pdf, EN → /resume-en.pdf (fichiers dans public/)
  resume: { fr: "/resume-fr.pdf", en: "/resume-en.pdf" } as L<string>,
  resumeFileName: { fr: "CV_Benicio_ALLAGLO_FR.pdf", en: "CV_Benicio_ALLAGLO_EN.pdf" } as L<string>,
  avatar: "/assets/images/my-profil.png",
  siteIcon: "/assets/images/icon-3d.png",

  // --- Traduits ---
  role: {
    fr: "Software Engineering | Passionné de Data & IA",
    en: "Software Engineering | Data & AI Engineering Enthusiast",
  } as L<string>,
  tagline: {
    fr: "Je conçois des applications web et mobiles robustes et évolutives, avec un cap assumé vers la Data Engineering.",
    en: "I build robust, scalable web and mobile applications, with a clear path toward Data Engineering.",
  } as L<string>,

  hero: {
    greeting: { fr: "Bonjour, je suis", en: "Hi, I'm" } as L<string>,
    headline: "Benicio ALLAGLO",
    rotatingRoles: {
      fr: [
        "Développeur Full-Stack",
        "Développeur Web & Mobile",
        "Passionné de Data & IA",
        "Créateur de solutions",
      ],
      en: [
        "Full-Stack Developer",
        "Web & Mobile Developer",
        "Data & AI Enthusiast",
        "Solution Builder",
      ],
    } as L<string[]>,
    intro: {
      fr: "Développeur passionné en pleine évolution vers la Data Engineering. Je transforme les idées en produits rapides, élégants et fiables, du frontend React/Next.js aux backends Node.js et aux applications mobiles Flutter, au service de la transformation digitale des entreprises.",
      en: "Passionate developer evolving toward Data Engineering. I turn ideas into fast, elegant and reliable products, from React/Next.js frontends to Node.js backends and Flutter mobile apps, serving companies' digital transformation.",
    } as L<string>,
  },

  about: {
    title: { fr: "Focus. Discipline. Résultats.", en: "Focus. Discipline. Results." } as L<string>,
    paragraphs: {
      fr: [
        "Je suis Benicio ALLAGLO, développeur Full-Stack Web & Mobile. J'avance avec une règle simple : rester concentré, travailler avec discipline et livrer des résultats concrets.",
        "Avant d'écrire une ligne de code, je prends le temps de réfléchir, souvent autour d'un café, et je prévois un plan A, un plan B et un plan C. C'est ainsi que j'ai construit une plateforme de prêt P2P en micro-services, une application de bibliothèque en Flutter et des assistants IA, du frontend React et Next.js au backend Node.js et Python.",
        "Serein face aux imprévus et toujours prêt pour le prochain défi, je vise toujours plus haut : aujourd'hui, la Data Engineering. Je suis ouvert aux opportunités, aux collaborations et aux missions freelance.",
      ],
      en: [
        "I'm Benicio ALLAGLO, a Full-Stack Web & Mobile developer. I follow one simple rule: stay focused, work with discipline and deliver concrete results.",
        "Before writing a line of code, I take time to think, often over a coffee, and I plan for a plan A, a plan B and a plan C. That's how I built a P2P lending platform on micro-services, a Flutter library app and AI assistants, from React and Next.js frontends to Node.js and Python backends.",
        "Calm under pressure and always ready for the next challenge, I keep aiming higher: today, Data Engineering. I'm open to opportunities, collaborations and freelance work.",
      ],
    } as L<string[]>,
  },

  // Chiffres clés affichés sous le hero.
  stats: [
    { value: "18+", label: { fr: "Projets", en: "Projects" } },
    { value: "4", label: { fr: "Expériences professionnelles", en: "Work experiences" } },
    { value: "3+", label: { fr: "Ans d'expérience", en: "Years of experience" } },
  ] as { value: string; label: L<string> }[],

  services: [
    {
      title: { fr: "Développement Web", en: "Web Development" },
      description: {
        fr: "Applications web modernes, responsives et accessibles avec React.js, Next.js et JavaScript.",
        en: "Modern, responsive and accessible web apps with React.js, Next.js and JavaScript.",
      },
      icon: "code",
    },
    {
      title: { fr: "Développement Mobile", en: "Mobile Development" },
      description: {
        fr: "Applications mobiles multiplateformes avec Flutter et gestion de données locale (SQLite).",
        en: "Cross-platform mobile apps with Flutter and local data storage (SQLite).",
      },
      icon: "server",
    },
    {
      title: { fr: "Intégration IA", en: "AI Integration" },
      description: {
        fr: "Intégration de modèles d'IA et d'API intelligentes pour enrichir les applications de fonctionnalités avancées.",
        en: "Integrating AI models and intelligent APIs to enrich applications with advanced features.",
      },
      icon: "cpu",
    },
    {
      title: { fr: "Data & Analytics", en: "Data & Analytics" },
      description: {
        fr: "Analyse de données et tableaux de bord avec PowerBI et Excel, du benchmark à la décision.",
        en: "Data analysis and dashboards with PowerBI and Excel, from benchmark to decision.",
      },
      icon: "sparkles",
    },
    {
      title: { fr: "Design & UI/UX", en: "Design & UI/UX" },
      description: {
        fr: "Interfaces soignées et intégration fidèle des maquettes avec Figma, Photoshop et Canva.",
        en: "Polished interfaces and pixel-faithful design integration with Figma, Photoshop and Canva.",
      },
      icon: "palette",
    },
  ] as Service[],
};

export type Profile = typeof profile;
