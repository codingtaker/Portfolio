import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/profile";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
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
    url: siteUrl,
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
  };

  return (
    <html lang={DEFAULT_LOCALE} className={`${inter.variable} ${mono.variable} ${display.variable} ${DEFAULT_THEME}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
