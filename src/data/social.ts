/**
 * Liens sociaux & contact. Les entrées vides sont masquées automatiquement.
 */

export interface SocialLink {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "mail" | "globe" | "whatsapp";
}

const allLinks: SocialLink[] = [
  {
    name: "GitHub",
    href: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? ""}`,
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mensah-benicio-allaglo-85a1a841b/",
    icon: "linkedin",
  },
  { name: "Twitter / X", href: "https://twitter.com/BenicioAllaglo", icon: "twitter" },
  { name: "WhatsApp", href: "https://wa.me/22870518857", icon: "whatsapp" },
  { name: "Email", href: "mailto:benicioallaglo@gmail.com", icon: "mail" },
];

export const socialLinks: SocialLink[] = allLinks.filter(
  (l) => l.href && l.href !== "https://github.com/"
);
