import { useState, type FormEvent } from "react";
import {
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  ArrowUpRight,
  Briefcase,
} from "lucide-react";
import { profile } from "../data/portfolio";
import { useToast } from "../components/Toast";

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copyValue = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`, "success");
    } catch {
      showToast(`Unable to copy ${label}`, "error");
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      const msg = "Please fill out your name, email, and message.";
      setErrorMsg(msg);
      showToast(msg, "error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${trimmed.name}`);
    const body = encodeURIComponent(
      `${trimmed.message}\n\n${trimmed.name}\n${trimmed.email}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    showToast("Opening your email app. Press send there to finish.", "success");
  };

  return (
    <div className="grid-bg pt-28 pb-20 sm:pt-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs text-signal">01. Open Channel</p>
        <h1 className="mt-3 font-display font-bold text-slate-100 text-4xl sm:text-6xl leading-[1.0]">
          Get in Touch
        </h1>
        <p className="mt-4 text-base text-mist leading-relaxed max-w-2xl">
          For embedded Linux BSPs, kernel and driver work, firmware or robotics. Email is
          the quickest way to reach me.
        </p>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-line bg-panel p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-fog flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  <span>Email</span>
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1.5 block text-sm sm:text-base text-slate-100 hover:text-signal transition-colors truncate"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.email, "Email")}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-line bg-void font-mono text-xs text-mist hover:border-signal/60 hover:text-signal transition-colors shrink-0"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>

            <div className="border border-line bg-panel p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-fog flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  <span>Phone</span>
                </p>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="mt-1.5 block font-mono text-sm text-slate-100 hover:text-signal transition-colors tabular-nums"
                >
                  {profile.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyValue(profile.phone, "Phone number")}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-line bg-void font-mono text-xs text-mist hover:border-signal/60 hover:text-signal transition-colors shrink-0"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </button>
            </div>

            <div className="border border-line bg-panel p-5">
              <p className="font-mono text-xs text-fog flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                <span>Location</span>
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-slate-100">
                {profile.location}
              </p>
              <p className="mt-1 font-mono text-xs text-fog tabular-nums">
                {profile.coords}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="border border-line bg-panel p-4 flex items-center justify-between text-sm text-slate-100 hover:border-signal/60 hover:text-signal transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="border border-line bg-panel p-4 flex items-center justify-between text-sm text-slate-100 hover:border-signal/60 hover:text-signal transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.upwork}
                target="_blank"
                rel="noreferrer"
                className="border border-line bg-panel p-4 flex items-center justify-between text-sm text-slate-100 hover:border-signal/60 hover:text-signal transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>Upwork</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="border border-line bg-panel p-4 flex items-center justify-between text-sm text-slate-100 hover:border-signal/60 hover:text-signal transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 border border-line bg-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-slate-100">
              Send a Direct Message
            </h2>
            <p className="mt-1.5 text-sm text-mist">
              This opens your email app with the message ready to send.
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mt-6 border border-amber/60 bg-void p-4 text-sm text-amber"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-mist mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full border border-line bg-void px-4 py-3 text-sm text-slate-100 placeholder:text-fog focus:border-signal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-mist mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="w-full border border-line bg-void px-4 py-3 text-sm text-slate-100 placeholder:text-fog focus:border-signal focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-mist mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share project scope, platform architecture, or role details..."
                  className="w-full border border-line bg-void px-4 py-3 text-sm text-slate-100 placeholder:text-fog focus:border-signal focus:outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 bg-signal text-void font-mono text-xs font-semibold tracking-wider hover:bg-emerald-400 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open in Email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
