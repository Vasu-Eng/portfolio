import { Link } from "react-router-dom";
import { Briefcase, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";

const footerLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-void">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <p className="font-display text-2xl font-bold text-slate-100">
              {profile.name}
            </p>
            <p className="mt-1.5 text-sm text-mist">
              {profile.role} · {profile.location}
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-5">
            <div className="flex flex-wrap gap-6">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-mist hover:text-signal transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-mist hover:text-signal transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={profile.upwork}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-mist hover:text-signal transition-colors"
              >
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Upwork</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-mist hover:text-signal transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-xs text-fog hover:text-signal transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row justify-between gap-3 text-xs text-fog">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono tabular-nums">{profile.coords} · Ahmedabad, India</p>
        </div>
      </div>
    </footer>
  );
}
