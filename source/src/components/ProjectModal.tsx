import { useEffect } from "react";
import { X, Github, ArrowUpRight, Trophy } from "lucide-react";
import Cover from "./Cover";
import type { ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-void/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-line bg-panel shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-line bg-panel/95 backdrop-blur-sm">
          <div className="font-mono text-xs text-mist truncate">
            {project.categoryLabel} · {project.period}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center h-9 w-9 border border-line bg-void text-slate-200 hover:border-signal hover:text-signal transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative h-64 sm:h-80 w-full bg-void overflow-hidden border-b border-line">
          <Cover key={project.id} project={project} />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent"
          />
        </div>

        <div className="p-6 sm:p-8">
          {project.award && (
            <p className="inline-flex items-center gap-2 font-mono text-xs text-amber mb-3">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              <span>{project.award}</span>
            </p>
          )}

          <h2
            id="project-modal-title"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-100 leading-tight text-balance"
          >
            {project.title}
          </h2>

          <p className="mt-2 font-mono text-xs text-signal">{project.stackLine}</p>

          <p className="mt-5 text-base text-slate-200 leading-relaxed">
            {project.description}
          </p>

          <div className="mt-6 pt-6 border-t border-line">
            <h3 className="font-mono text-xs tracking-wider text-fog mb-4">
              Highlights
            </h3>
            <ul className="space-y-3">
              {project.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-mist leading-relaxed">
                  <span className="text-signal font-mono shrink-0" aria-hidden="true">
                    ▸
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-xs text-fog">
              Stack: {project.stack.join(" · ")}
            </p>

            <div className="flex flex-wrap items-center gap-4">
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
                className="inline-flex items-center gap-2 px-4 py-2 bg-signal text-void font-mono text-xs font-semibold hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
