"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";
import { ThemeToggle, LanguageToggle } from "@/components/ui/Toggles";

/** Sections suivies par le « scroll spy » (ids présents sur la page d'accueil). */
const SECTIONS = ["home", "projects", "skills", "experience", "contact"] as const;
type SectionId = (typeof SECTIONS)[number];

/** V2 — Navbar en pilule (logo · liens centrés · langue / thème / CV). */
export function Navbar() {
  const { locale } = useApp();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");

  const links: { id: SectionId; label: string; href: string }[] = [
    { id: "home", label: pick(ui.nav.home, locale), href: "/#home" },
    { id: "projects", label: pick(ui.nav.projects, locale), href: "/#projects" },
    { id: "skills", label: pick(ui.nav.skills, locale), href: "/#skills" },
    { id: "experience", label: pick(ui.nav.experience, locale), href: "/#experience" },
    { id: "contact", label: pick(ui.nav.contact, locale), href: "/#contact" },
  ];

  // Ombre / fond renforcés dès qu'on défile.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy : surligne la section visible (page d'accueil uniquement).
  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname.startsWith("/projects") ? "projects" : "home");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  // Échap ferme le menu mobile.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const resumeHref = pick(profile.resume, locale);
  const resumeName = pick(profile.resumeFileName, locale);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <a
        href="#main"
        className="btn-primary sr-only focus:not-sr-only focus:!absolute focus:left-4 focus:top-4 focus:z-10 focus:!px-5 focus:!py-3"
      >
        {pick(ui.common.skipToContent, locale)}
      </a>
      <nav className="container-page flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          href="/#home"
          className={cn(
            "rounded-full px-3 py-1.5 font-mono text-lg font-bold tracking-tight transition-colors",
            scrolled && "glass"
          )}
        >
          <span className="text-fg">{profile.firstName.toLowerCase()}</span>
          <span className="text-ember">.</span>
        </Link>

        {/* Liens centrés dans une pilule */}
        <ul
          className={cn(
            "glass hidden items-center gap-1 rounded-full p-1.5 transition-shadow md:flex",
            scrolled && "shadow-card"
          )}
        >
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-4 py-1.5 text-sm transition-colors",
                    isActive
                      ? "bg-ember/15 font-semibold text-ember"
                      : "text-muted hover:text-fg"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={resumeHref}
            download={resumeName}
            className="group hidden items-center gap-2 rounded-full border border-ember/60 px-4 py-2 text-sm font-semibold text-fg transition-colors hover:bg-ember hover:text-ink sm:inline-flex"
          >
            <FileDown size={16} className="text-ember transition-colors group-hover:text-ink" />
            {pick(ui.nav.cv, locale)}
          </a>
          <button
            className="rounded-full border border-border p-2 text-fg md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {open && (
        <div id="mobile-menu" className="container-page mt-2 md:hidden">
          <ul className="glass flex flex-col rounded-2xl p-2 shadow-card">
            {links.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-sm transition-colors",
                    active === link.id ? "bg-ember/15 text-ember" : "text-muted hover:text-fg"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={resumeHref}
                download={resumeName}
                className="mt-1 flex items-center gap-2 rounded-xl bg-ember px-4 py-3 text-sm font-semibold text-ink"
              >
                <FileDown size={16} /> {pick(ui.common.downloadCv, locale)}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
