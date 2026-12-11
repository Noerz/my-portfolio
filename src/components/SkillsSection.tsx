"use client";

import { Section } from "@/components/Section";
import { Skill } from "@/types/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";

const categories = ["backend", "database", "infrastructure", "tool", "other"] as const;

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const { t } = useLanguage();

  return (
    <Section id="skills" title={t("skills.title")}>
      <dl className="divide-y divide-[var(--line)]">
        {categories.map((category) => {
          const names = skills.filter((skill) => skill.category === category).map((skill) => skill.name);
          return names.length > 0 && (
            <div key={category} className="grid gap-2 py-4 sm:grid-cols-[1fr_2fr]">
              <dt className="font-semibold">{t(`skills.${category}`)}</dt>
              <dd className="text-[var(--muted)] leading-relaxed">{names.join(" · ")}</dd>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
