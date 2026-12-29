import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { projects, type ProjectCategory, type ProjectItem } from "../data/portfolio";

type FilterOption = "all" | ProjectCategory;

const filters: { id: FilterOption; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "bsp", label: "Embedded Linux & BSP" },
  { id: "kernel", label: "Kernel & Drivers" },
  { id: "firmware", label: "Firmware & IoT" },
  { id: "robotics", label: "Robotics" },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="grid-bg pt-28 pb-20 sm:pt-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs text-signal">01. Project Laboratory</p>
            <h1 className="mt-3 font-display font-bold text-slate-100 text-4xl sm:text-6xl leading-[1.0]">
              Projects
            </h1>
            <p className="mt-4 text-base text-mist leading-relaxed max-w-2xl">
              Upstream kernel work, custom Linux platforms, microcontroller firmware,
              startup products and competition robotics.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5 p-1 border border-line bg-panel shrink-0"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal ${
                    active
                      ? "bg-signal text-void font-semibold"
                      : "text-mist hover:text-slate-100"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={activeFilter === "all" && Boolean(project.feature)}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
