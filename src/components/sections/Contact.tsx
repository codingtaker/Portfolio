"use client";

import { Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social";
import { SectionReveal } from "@/components/ui/SectionReveal";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { useApp } from "@/context/AppContext";
import { ui } from "@/i18n/ui";
import { pick } from "@/i18n/config";

export function Contact() {
  const { locale } = useApp();
  const whatsappUrl = `https://wa.me/${profile.whatsapp}`;

  return (
    <section id="contact" className="container-page scroll-mt-24 py-24">
      <SectionReveal>
        <div className="card relative overflow-hidden p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-cyan/10" />
          <div className="relative">
            <span className="font-mono text-sm uppercase tracking-widest text-accent-glow">
              {pick(ui.contact.eyebrow, locale)}
            </span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              {pick(ui.contact.title, locale)}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              {pick(ui.contact.text, locale)}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <Mail size={18} /> {profile.email}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-[#25D366] text-white shadow-glow hover:bg-[#1ebe5b]"
              >
                <MessageCircle size={18} /> {pick(ui.contact.whatsapp, locale)}
              </a>
              <a
                href={pick(profile.resume, locale)}
                download={pick(profile.resumeFileName, locale)}
                className="btn-ghost"
              >
                {pick(ui.contact.downloadCv, locale)} <ArrowUpRight size={18} />
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:border-accent hover:text-fg"
                  >
                    <SocialIcon name={link.icon} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
