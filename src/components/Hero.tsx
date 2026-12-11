"use client";

import { PortfolioData } from "@/types/portfolio";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";

export function Hero({ data }: { data: PortfolioData["owner"] }) {
  const { t } = useLanguage();
  
  return (
    <div className="grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
      <div className="sm:order-last">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full overflow-hidden border border-[var(--line)] grayscale">
          {data.avatarUrl ? (
            <Image
              src={data.avatarUrl}
              alt=""
              fill
              sizes="(min-width: 768px) 144px, (min-width: 640px) 112px, 96px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-[var(--accent)] flex items-center justify-center text-accent-foreground text-3xl sm:text-4xl md:text-5xl font-bold">
              {data.name.charAt(0)}
            </div>
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <p className="eyebrow">Backend Developer / {data.location}</p>
        <h1 className="max-w-[16ch] text-[clamp(2.5rem,6.5vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">{data.heroName ?? data.name}</h1>
        <p className="max-w-[55ch] text-[var(--muted)] text-base md:text-lg leading-relaxed">{t(data.summary)}</p>
        <div className="flex flex-wrap items-center gap-3 mt-2">
          <a
            href="#projects"
            className="bg-[var(--accent)] text-accent-foreground px-6 py-3 text-sm font-semibold hover:brightness-95 transition-[filter]"
          >
            {t("hero.viewProjects")}
          </a>
          <a
            href="#contact"
            className="border border-[var(--line)] px-6 py-3 text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            {t("hero.contact")}
          </a>
          
        </div>
        <div className="flex flex-wrap gap-x-5 text-sm" aria-label={t("hero.downloadCV")}>
          <a className="text-link py-2" href="/MustaqimPratamaRahmadi_Resume_FullstackDeveloper.pdf" download>{t("hero.cvIndonesia")} <span aria-hidden="true">↓</span></a>
          <a className="text-link py-2" href="/MustaqimPratamaRahmadi_Resume_FullstackDeveloper_EN.pdf" download lang="en">CV English <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </div>
  );
}
