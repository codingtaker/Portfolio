"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

const ICON_BUTTON =
  "grid h-10 w-10 place-items-center rounded-full border border-border text-muted transition-colors hover:border-ember hover:text-ember";

/** V2 : navigation, réseaux, puis le nom en très grand sur toute la largeur. */
export function Footer() {
  const { locale } = useApp();

  const links = [
    { label: pick(ui.nav.projects, locale), href: "/#projects" },
    { label: pick(ui.nav.skills, locale), href: "/#skills" },
    { label: pick(ui.nav.experience, locale), href: "/#experience" },
    { label: "FAQ", href: "/#faq" },
    { label: pick(ui.nav.contact, locale), href: "/#contact" },
  ];

  return (
    <footer className="overflow-hidden border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-6 pt-10 md:flex-row">
        <nav aria-label={pick(ui.footer.nav, locale)}>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted transition-colors hover:text-ember">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={link.name}
              className={ICON_BUTTON}
            >
              <SocialIcon name={link.icon} className="h-[18px] w-[18px]" />
            </a>
          ))}
        </div>
      </div>

      <p
        aria-hidden="true"
        className="title-display mt-10 select-none whitespace-nowrap bg-gradient-to-b from-ember to-ember/10 bg-clip-text text-center text-[16.5vw] !leading-[1.1] text-transparent"
      >
        {profile.name}
      </p>

      <div className="container-page flex items-center justify-between gap-4 py-6 text-sm text-muted">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {profile.name}. {pick(ui.footer.built, locale)}
        </p>
        <Link href="/#home" aria-label={pick(ui.footer.top, locale)} className={`${ICON_BUTTON} shrink-0`}>
          <ArrowUp size={18} />
        </Link>
      </div>
    </footer>
  );
}
