"use client";

import Link from "next/link";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

export function Footer() {
  const { locale } = useApp();

  return (
    <footer className="mt-24 border-t border-border">
      <div className="container-page flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <Link href="/#home" className="font-mono text-lg font-bold">
            <span className="gradient-text">{profile.name}</span>
          </Link>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} {profile.name}. {pick(ui.footer.built, locale)}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="rounded-lg border border-border p-2 text-muted transition-colors hover:border-accent hover:text-fg"
            >
              <SocialIcon name={link.icon} className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
