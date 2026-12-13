import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Loader2, Mail, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { profile, socials } from "../data/content";
import { socialIcon } from "./icons";
import { Reveal } from "./motion";
import ResumeButton from "./ResumeButton";

function CopyRow({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="card card-hover flex items-center gap-4 p-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
        <Icon size={18} />
      </span>
      <a href={href} className="min-w-0 flex-1">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="truncate font-medium text-slate-100">{value}</p>
      </a>
      <button
        type="button"
        aria-label={`Copy ${label.toLowerCase()}`}
        onClick={() => {
          navigator.clipboard?.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
        className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-400 transition hover:text-white"
      >
        {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
      </button>
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const data = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: data.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition focus:border-accent/60 focus:ring-4 focus:ring-accent/10";

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 p-6 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-accent-cyan/10 blur-[120px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="h-px w-8 bg-accent-cyan/60" />
                  Contact
                </span>
                <h2 className="h2">
                  Let's build something <span className="text-gradient">great together.</span>
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-400">
                  Hiring for a full-stack or frontend role, or need a reliable engineer for a product? I usually reply within 24 hours.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-9 space-y-3">
                <CopyRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
                <CopyRow icon={Phone} label="Phone" value={profile.phone} href={profile.phoneHref} />
              </Reveal>

              <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
                <ResumeButton variant="ghost" />
                <div className="flex gap-2">
                  {socials.map(({ name, href }) => {
                    const Icon = socialIcon[name];
                    return (
                      <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:text-white">
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="card space-y-4 bg-ink-950/50 p-6 sm:p-8">
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don't fill this out: <input name="bot-field" />
                  </label>
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-slate-400">Name</span>
                    <input required name="name" autoComplete="name" placeholder="Jane Doe" className={input} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-slate-400">Email</span>
                    <input required type="email" name="email" autoComplete="email" placeholder="jane@company.com" className={input} />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-400">Company (optional)</span>
                  <input name="company" autoComplete="organization" placeholder="Acme Inc." className={input} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-400">Message</span>
                  <textarea required name="message" rows={5} placeholder="Tell me about the role or project…" className={`${input} resize-none`} />
                </label>

                <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-70">
                  {status === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>

                <AnimatePresence>
                  {(status === "sent" || status === "error") && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className={`text-center text-sm ${status === "sent" ? "text-emerald-400" : "text-rose-400"}`}
                    >
                      {status === "sent" ? (
                        "Thanks! Your message is on its way. I'll get back to you shortly."
                      ) : (
                        <>
                          Something went wrong. Please email me directly at{" "}
                          <a className="underline" href={`mailto:${profile.email}`}>
                            {profile.email}
                          </a>
                          .
                        </>
                      )}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
