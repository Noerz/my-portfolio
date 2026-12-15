"use client";

import { Section } from "@/components/Section";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";
import { useLanguage } from "@/contexts/LanguageContext";

interface AboutSectionProps {
  bio?: string;
}

export function AboutSection({ bio }: AboutSectionProps) {
  const { t } = useLanguage();
  
  return (
    <Section id="about" title={t("about.title")}>
      <div className="max-w-3xl mx-auto space-y-6 ">
        <AnimateOnScroll animation="fade-up" duration={600}>
            <div className="max-w-3xl text-sm md:text-base">
              <div className="border-l-2 border-[var(--accent)] pl-6 sm:pl-8">
                <p className="leading-relaxed text-base mb-4 text-zinc-700 dark:text-zinc-300">
                  {t("about.intro1")}
                </p>
                <p className="leading-relaxed text-base mb-4 text-zinc-700 dark:text-zinc-300">
                  {t("about.intro2")}
                </p>
                {bio && <p className="leading-relaxed text-base">{bio}</p>}
              </div>
            </div>
        </AnimateOnScroll>

        <div className="grid md:grid-cols-2 gap-8">
          <AnimateOnScroll animation="slide-left" delay={100} duration={600}>
              <div className="border-t border-[var(--line)] pt-5 h-full">
                <div className="eyebrow mb-3">01</div>
                <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100">
                  {t("about.philosophy")}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {t("about.philosophyDesc")}
                </p>
              </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="slide-right" delay={100} duration={600}>
              <div className="border-t border-[var(--line)] pt-5 h-full">
                <div className="eyebrow mb-3">02</div>
                <h3 className="font-bold text-lg mb-2 text-zinc-900 dark:text-zinc-100">
                  {t("about.approach")}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {t("about.approachDesc")}
                </p>
              </div>

          </AnimateOnScroll>
        </div>
      </div>
    </Section>
  );
}
