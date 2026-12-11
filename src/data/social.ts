/**
 * Liens sociaux & contact. Les entrées vides sont masquées automatiquement.
 */

export interface SocialLink {
  name: string;
  href: string;
  /** Texte affiché dans la section Contact. Sans lui, le lien reste dans le footer seulement. */
  handle?: string;
  icon: "github" | "linkedin" | "twitter" | "mail" | "globe" | "whatsapp";
}

const allLinks: SocialLink[] = [
  {
    name: "Email",
    href: "mailto:benicioallaglo@gmail.com",
    handle: "benicioallaglo@gmail.com",
    icon: "mail",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/22870518857",
    handle: "+228 70 51 88 57",
    icon: "whatsapp",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mensah-benicio-allaglo-85a1a841b/",
    handle: "Benicio Allaglo",
    icon: "linkedin",
  },
  {
    name: "GitHub",
    href: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? ""}`,
    handle: `@${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? ""}`,
    icon: "github",
  },
  { name: "Twitter / X", href: "https://twitter.com/BenicioAllaglo", icon: "twitter" },
];

export const socialLinks: SocialLink[] = allLinks.filter(
  (l) => l.href && l.href !== "https://github.com/"
);
