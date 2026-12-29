import { ArrowUpRight, Github, Maximize2, Trophy } from "lucide-react";
import Cover from "./Cover";
import type { ProjectItem } from "../data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
  featured?: boolean;
}

export default function ProjectCard({
  project,
  onInspect,
  featured = false,
}: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col border border-line bg-panel transition-colors duration-200 hover:border-signal/50 ${
        featured ? "lg:col-span-2" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title}`}
        className={`relative w-full overflow-hidden bg-void text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal ${
          featured ? "h-60 sm:h-72" : "h-52 sm:h-56"
        }`}
      >
        <Cover key={project.id} project={project} />
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t from-panel to-transparent ${
            project.image ? "via-panel/20" : "via-transparent opacity-50"
          }`}
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-void/85 border border-line px-2.5 py-1 font-mono text-[11px] text-slate-200 group-hover:border-signal/60 group-hover:text-signal transition-colors">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span>Inspect</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Clean unboxed metadata with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-fog mb-3">
          <span>{project.period}</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
          {project.award && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-amber font-medium">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.award}</span>
              </span>
            </>
          )}
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100 leading-snug text-balance">
          {project.title}
        </h3>

        <p className="mt-1.5 font-mono text-xs text-signal/90">{project.stackLine}</p>

        <p className="mt-4 text-sm text-mist leading-relaxed">{project.description}</p>

        <ul className="mt-5 space-y-2.5 flex-1">
          {project.points.slice(0, featured ? 3 : 2).map((point) => (
            <li key={point} className="flex gap-3 text-sm text-fog leading-relaxed">
              <span className="text-signal font-mono shrink-0" aria-hidden="true">
                ▸
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs text-fog">
            {project.stack.join(" · ")}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="font-mono text-xs text-slate-200 hover:text-signal transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
            >
              Details
            </button>
            {project.links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-signal hover:underline whitespace-nowrap"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-signal hover:underline whitespace-nowrap shrink-0"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
