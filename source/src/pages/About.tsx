import { Link } from "react-router-dom";
import { ArrowRight, Cpu, GitBranch, GraduationCap, ShieldCheck } from "lucide-react";
import { ABOUT_IMAGE, award, education, profile } from "../data/portfolio";

const principles = [
  {
    icon: Cpu,
    title: "Silicon to userspace",
    body: "Most at home below the OS: boot flows, Device Tree, kernel drivers, DMA, and interrupts — then wiring the full stack cleanly up to application logic.",
  },
  {
    icon: ShieldCheck,
    title: "Determinism over default",
    body: "Real-time robotics leaves no room for unpredictable stalls. Kernel preemption, interrupt latency, and watchdog fault handling are measured and benchmarked under load.",
  },
  {
    icon: GitBranch,
    title: "Reproducible by design",
    body: "Every custom Linux image, Yocto meta-layer, and cross-compilation pipeline is scripted for clean, repeatable source-to-image builds across targets.",
  },
];

export default function About() {
  return (
    <div className="grid-bg pt-28 pb-20 sm:pt-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Hero Split */}
        <section>
          <p className="font-mono text-xs text-signal">01. Personnel Profile</p>
          <h1 className="mt-3 font-display font-bold text-slate-100 text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-balance">
            Engineer of the <span className="text-signal text-glow">lower layers.</span>
          </h1>

          <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <p className="text-lg sm:text-xl text-slate-200 leading-relaxed">
                  {profile.summary}
                </p>

                <p className="text-base text-mist leading-relaxed">
                  I started in electronics &amp; telecommunication at SGSITS Indore, took a
                  national Top 5 finish in IIT Bombay&apos;s e-Yantra Robotics Competition,
                  founded the ZRescue robotics team and co-founded WaLC&amp;MS, a water-pump
                  controller startup. At Addverb I moved into industrial robotics: real-time
                  firmware, PLC control for AMRs and electrical design.
                </p>

                <p className="text-base text-mist leading-relaxed">
                  Today I lead embedded systems at Maharshi Industries, building the Yocto BSP
                  for Raspberry Pi 5 robot controllers. Outside work I contribute to the
                  upstream kernel, maintain the meta-rag Yocto layer and am available for
                  embedded Linux and firmware projects on Upwork.
                </p>
              </div>

              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-signal">
                  Current Role: Embedded Systems Lead · Maharshi Industries Pvt. Ltd.
                </p>
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200 hover:text-signal transition-colors"
                >
                  <span>Full Career Trace</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[420px] border border-line bg-panel p-2 clip-frame flex flex-col">
                <div className="relative flex-1 overflow-hidden bg-void">
                  <img
                    src={ABOUT_IMAGE}
                    alt="Vasudev Kesharwani presenting NaviGuide, his radar-based smart blind stick, at the e-Yantra Innovation Challenge"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between font-mono text-[11px] text-fog">
                  <span>Presenting NaviGuide, eYIC 2023–24</span>
                  <span>IIT Bombay</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Operating Principles */}
        <section className="mt-20 pt-16 border-t border-line">
          <p className="font-mono text-xs text-signal">02. Operating Principles</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-100">
            How I Approach Systems Engineering
          </h2>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border border-line bg-panel p-6 sm:p-7">
                  <Icon className="h-5 w-5 text-signal" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-mist leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Education & Honour */}
        <section className="mt-20 pt-16 border-t border-line grid md:grid-cols-2 gap-6">
          <div className="border border-line bg-panel p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs text-signal">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>03. Education</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-slate-100">
              {education.degree}
            </h3>
            <p className="mt-1.5 text-base text-slate-200">{education.institution}</p>
            <p className="mt-4 font-mono text-xs text-fog tabular-nums">
              {education.period} · CGPA {education.cgpa}
            </p>
            <p className="mt-2 font-mono text-xs text-fog">{education.school}</p>
          </div>

          <div className="border border-line bg-panel p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-amber">04. Highest Honour</p>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-100">
                {award.rank} · {award.organizer}
              </h3>
              <p className="mt-1.5 text-sm text-mist">
                {award.competition} ({award.outOf})
              </p>
              <p className="mt-3 text-sm text-fog leading-relaxed">{award.detail}</p>
            </div>

            <div className="mt-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 font-mono text-xs text-signal hover:underline"
              >
                <span>Browse Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
