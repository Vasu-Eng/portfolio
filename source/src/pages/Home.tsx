import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Award, Layers, Terminal } from "lucide-react";
import Oscilloscope from "../components/Oscilloscope";
import Marquee from "../components/Marquee";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import {
  award,
  profile,
  projects,
  services,
  skillGroups,
  stats,
  type ProjectItem,
} from "../data/portfolio";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="grid-bg">
      {/* Hero Split */}
      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs tracking-wider text-signal">
                  {profile.role} · {profile.location}
                </p>

                <h1 className="mt-4 font-display font-bold text-slate-100 text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-balance">
                  {profile.firstName}{" "}
                  <span className="text-signal text-glow">{profile.lastName}</span>
                </h1>

                <p className="mt-5 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                  I bring up Linux on embedded boards and write the firmware that talks to
                  it, from Yocto, kernel and Device Tree down to STM32 and ESP32.
                </p>

                <p className="mt-4 text-sm sm:text-base text-mist leading-relaxed max-w-2xl">
                  {profile.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-signal text-void font-mono text-xs font-semibold tracking-wider hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-line bg-panel text-slate-100 font-mono text-xs font-medium tracking-wider hover:border-signal/60 hover:text-signal transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <Oscilloscope />

              <div className="border border-line bg-panel p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-signal">
                    Currently Building
                  </span>
                  <span className="font-mono text-xs text-fog">
                    MIPL · Sept 2026 — Present
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-mist leading-relaxed">
                  A Yocto/OpenEmbedded BSP for Raspberry Pi 5 robot controllers at
                  Maharshi Industries: custom meta-layers, kernel configuration, Device
                  Tree and reproducible builds.
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-line bg-panel divide-y lg:divide-y-0 lg:divide-x divide-line">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-5 sm:p-6 ${
                  idx % 2 === 1 ? "border-l border-line lg:border-l-0" : ""
                }`}
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-slate-100 tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-xs text-mist leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* Verified Credential — IIT Bombay */}
      <section className="py-16 sm:py-20 border-b border-line bg-void">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="border border-line bg-panel p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 font-mono text-xs text-amber">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>National Recognition · {award.organizer}</span>
              </div>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-slate-100 text-balance">
                {award.rank}{" "}
                <span className="text-mist font-medium text-2xl sm:text-3xl">
                  {award.outOf}
                </span>
              </h2>

              <p className="mt-2 font-mono text-xs text-fog">
                {award.competition}
              </p>

              <p className="mt-4 text-sm sm:text-base text-mist leading-relaxed">
                {award.detail}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-line bg-void text-slate-100 font-mono text-xs hover:border-signal/60 hover:text-signal transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Career Trace</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <a
                href={award.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-amber/50 text-amber font-mono text-xs hover:bg-amber hover:text-void transition-colors whitespace-nowrap shrink-0"
              >
                <span>e-Yantra</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-signal">01. Selected Work</p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-slate-100">
                Featured Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs text-signal hover:underline whitespace-nowrap shrink-0"
            >
              <span>All {projects.length} Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {projects.slice(0, 7).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={Boolean(project.feature)}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Capability Matrix */}
      <section className="py-16 sm:py-24 border-t border-line bg-panel/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs text-signal">02. Capability Matrix</p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-slate-100">
                Technical Stack
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-xs text-fog">
              <Layers className="h-4 w-4 text-signal" aria-hidden="true" />
              <span>{skillGroups.length} Engineering Domains</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="border border-line bg-panel p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-100">
                    {group.title}
                  </h3>
                  <p className="mt-4 font-mono text-xs text-mist leading-loose">
                    {group.skills.join(" · ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Freelance services */}
      <section className="py-16 sm:py-24 border-t border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="font-mono text-xs text-signal">03. Freelance Services</p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-slate-100">
            Work With Me on Upwork
          </h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {services.map((service) => (
              <a
                key={service.url}
                href={service.url}
                target="_blank"
                rel="noreferrer"
                className="group border border-line bg-panel p-6 sm:p-7 hover:border-signal/50 transition-colors"
              >
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-100">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-mist leading-relaxed">{service.body}</p>
                <p className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-signal group-hover:underline">
                  <span>View on Upwork</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 sm:py-24 border-t border-line bg-void">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="border border-line bg-panel p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-signal">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>Open for Embedded Linux & Firmware Projects</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-slate-100 leading-tight text-balance">
                Have a board, a BSP issue or a firmware bug?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-mist leading-relaxed">
                Send me the details and I'll reply with a clear plan and an honest estimate.
                You can also hire me directly on Upwork.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-signal text-void font-mono text-xs font-semibold tracking-wider hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={profile.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-line bg-void text-slate-100 font-mono text-xs hover:border-signal/60 hover:text-signal transition-colors whitespace-nowrap shrink-0"
              >
                <span>Hire Me on Upwork</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
