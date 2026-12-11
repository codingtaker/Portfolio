/**
 * Adresse publique du site, sans « / » final (SEO, sitemap, partages).
 * Sur Vercel, le domaine de production réel est fourni automatiquement : il passe
 * avant NEXT_PUBLIC_SITE_URL, qui peut rester bloqué sur une ancienne adresse.
 */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  vercelDomain
    ? `https://${vercelDomain}`
    : process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
