import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { siteUrl } from "@/lib/site";
import { pick, DEFAULT_LOCALE, DEFAULT_THEME } from "@/i18n/config";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
// V2 — police display condensée pour les grands titres (esprit manga / affiche).
const display = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const role = pick(profile.role, DEFAULT_LOCALE);
const tagline = pick(profile.tagline, DEFAULT_LOCALE);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} : ${role}`,
    template: `%s : ${profile.name}`,
  },
  description: tagline,
  keywords: [
    profile.name,
    "portfolio",
    "software engineer",
    "full-stack developer",
    "web developer",
    "mobile developer",
    "Flutter",
    "AI",
    "Togo",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  icons: { icon: profile.siteIcon, shortcut: profile.siteIcon, apple: profile.siteIcon },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    url: "./", // relatif à la page affichée
    title: `${profile.name} : ${role}`,
    description: tagline,
    siteName: `${profile.name} · Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} : ${role}`,
    description: tagline,
  },
  robots: { index: true, follow: true },
};

// Avoids a flash of the wrong theme before React hydrates.
const noFlashScript = `
(function() {
  try {
    var t = localStorage.getItem('portfolio-theme') || '${DEFAULT_THEME}';
    var l = localStorage.getItem('portfolio-locale') || '${DEFAULT_LOCALE}';
    var r = document.documentElement;
    r.classList.remove('dark','light');
    r.classList.add(t === 'light' ? 'light' : 'dark');
    r.lang = (l === 'en') ? 'en' : 'fr';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: role,
    description: tagline,
    url: siteUrl,
    email: profile.email,
    image: `${siteUrl}${profile.avatar}`,
    sameAs: socialLinks.filter((l) => /github|linkedin|twitter/.test(l.icon)).map((l) => l.href),
  };

  return (
    <html lang={DEFAULT_LOCALE} className={`${inter.variable} ${mono.variable} ${display.variable} ${DEFAULT_THEME}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
        {/* Sans JavaScript, tout le contenu reste visible. */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
