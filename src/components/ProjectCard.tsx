"use client";
import { Project } from "@/types/portfolio";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();
  return (
      <article className="group border-t border-[var(--line)] py-6 grid gap-4 md:grid-cols-[1.1fr_2fr_auto] md:items-start hover:border-[var(--accent)] transition-colors">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {project.name}
          </h3>
          {project.featured && (
            <span className="text-xs bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full font-semibold animate-pulse-glow">
              {t("projects.featured")}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
            {project.description}
          </p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 mt-4">
            {project.techStack.map((tech: string) => (
              <li key={tech} className="meta">{tech}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-4 md:justify-end">
          <Link href={`/projects/${project.id}`} className="text-link text-sm font-semibold">
            {t("projects.detail")} ↗
          </Link>
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm font-semibold"
            >
              {t("projects.repo")} ↗
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-sm font-semibold"
            >
              {t("projects.live")} ↗
            </a>
          )}
          <span className="meta self-center">{project.year}</span>
        </div>
      </article>
  );
}
