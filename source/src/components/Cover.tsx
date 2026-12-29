import { useState } from "react";
import type { ProjectItem } from "../data/portfolio";

/** Project visual: a photo when there is one, otherwise a text panel. */
export default function Cover({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);
  if (project.image && !failed) {
    return (
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{ objectPosition: project.imagePosition ?? "center" }}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }
  const [head, ...rest] = project.cover ?? [project.title];
  return (
    <div className="grid-bg h-full w-full flex flex-col justify-center gap-2 px-6 sm:px-8 bg-void">
      <span className="font-mono text-base sm:text-xl font-bold text-signal leading-snug break-words">
        {head}
      </span>
      {rest.map((line) => (
        <span key={line} className="font-mono text-xs sm:text-sm text-mist">
          {line}
        </span>
      ))}
    </div>
  );
}
