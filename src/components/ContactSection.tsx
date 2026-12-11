"use client";

import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Section } from "@/components/Section";
import { PortfolioData } from "@/types/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

interface ContactSectionProps {
  owner: PortfolioData["owner"];
}

export function ContactSection({ owner }: ContactSectionProps) {
  const { t } = useLanguage();
  
  const links = [
    owner.email && {
      label: t("contact.email"),
      value: owner.email,
      href: `mailto:${owner.email}`,
      icon: Mail,
      external: false,
    },
    owner.github && {
      label: t("contact.github"),
      value: new URL(owner.github).hostname + new URL(owner.github).pathname,
      href: owner.github,
      icon: Github,
      external: true,
    },
    owner.linkedin && {
      label: t("contact.linkedin"),
      value: new URL(owner.linkedin).hostname + new URL(owner.linkedin).pathname,
      href: owner.linkedin,
      icon: Linkedin,
      external: true,
    },
    owner.twitter && {
      label: "X",
      value: "@mustaqimpratama",
      href: owner.twitter,
      icon: Twitter,
      external: true,
    },
  ].filter(Boolean) as Array<{
    label: string;
    value: string;
    href: string;
    icon: typeof Mail;
    external: boolean;
  }>;

  return (
    <Section id="contact" title={t("contact.title")}>
      <div className="relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8 md:p-10">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[var(--accent)] opacity-[0.08] blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_1.25fr] lg:items-end">
          <div>
            <span className="eyebrow">{t("contact.title")}</span>
            <h3 className="mt-4 max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
              {t("contact.description")}
            </h3>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--muted)]">
              {t("contact.profile")} · Backend Developer
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <a
                key={href}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex min-w-0 items-center gap-4 border border-[var(--line)] bg-[var(--paper)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--accent)] text-accent-foreground transition-transform duration-300 group-hover:rotate-6">
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--muted)]">{label}</span>
                  <span className="mt-1 block truncate text-sm font-medium text-[var(--ink)]">{value}</span>
                </span>
                <ArrowUpRight className="shrink-0 text-[var(--muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
