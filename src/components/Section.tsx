import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section id={id} className={`relative px-5 sm:px-8 py-16 sm:py-20 md:py-28 max-w-6xl mx-auto ${className || ""}`}>
      {title && (
        <div className="mb-10 sm:mb-14 flex items-baseline gap-4 border-b border-[var(--line)] pb-4">
          <span className="text-xs font-mono tracking-[0.2em] text-[var(--accent)]">/</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>
        </div>
      )}
      {children}
    </section>
  );
}
