import { Link } from "react-router-dom";
import { ArrowRight, Briefcase } from "lucide-react";
import { experience, leadership } from "../data/portfolio";

export default function Experience() {
  return (
    <div className="grid-bg pt-28 pb-20 sm:pt-32">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs text-signal">01. Career Trace</p>
        <h1 className="mt-3 font-display font-bold text-slate-100 text-4xl sm:text-6xl leading-[1.0] text-balance">
          Engineering Experience
        </h1>
        <p className="mt-4 text-base sm:text-lg text-mist leading-relaxed max-w-3xl">
          From IIT Bombay&apos;s ERTS Lab to robot control systems at Addverb, and now the
          Embedded Linux platform at Maharshi Industries.
        </p>

        <div className="mt-12 space-y-8">
          {experience.map((job, idx) => (
            <article
              key={job.id}
              className="border border-line bg-panel p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-line">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-fog">
                    <span>0{idx + 1}.</span>
                    <span>{job.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                    {job.current && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-signal font-medium">Current Role</span>
                      </>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-100">
                    {job.role}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Briefcase className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                    <span>{job.company}</span>
                  </p>
                </div>
              </div>

              {job.summary && (
                <p className="mt-5 text-sm sm:text-base text-slate-200 leading-relaxed">
                  {job.summary}
                </p>
              )}

              <ul className="mt-5 space-y-3">
                {job.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm sm:text-base text-mist leading-relaxed"
                  >
                    <span className="text-signal font-mono shrink-0" aria-hidden="true">
                      ▸
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-line">
                <p className="font-mono text-xs text-fog">
                  Focus: {job.tags.join(" · ")}
                </p>
              </div>
            </article>
          ))}
        </div>

        <h2 className="mt-20 font-display text-3xl sm:text-4xl font-bold text-slate-100">
          Startups, Leadership &amp; Early Work
        </h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {leadership.map((job) => (
            <article key={job.id} className="border border-line bg-panel p-6">
              <p className="font-mono text-xs text-fog">
                {job.period} · {job.location}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-100">
                {job.role}, {job.company}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-mist leading-relaxed">
                    <span className="text-signal font-mono shrink-0" aria-hidden="true">
                      ▸
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border border-line bg-panel p-6">
          <p className="text-sm text-mist">
            Looking for hands-on BSP, kernel driver, or firmware architecture details?
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-signal text-void font-mono text-xs font-semibold hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Inspect Projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
