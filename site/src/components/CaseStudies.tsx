import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { caseStudies } from "../data/content";
import { Reveal, SectionHeading } from "./motion";

function SpotlightCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(124,108,255,0.14), transparent 70%)`;

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-200);
        y.set(-200);
      }}
      className="card card-hover group relative h-full overflow-hidden p-7 sm:p-9"
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative">{children}</div>
    </div>
  );
}

export default function CaseStudies() {
  return (
    <section id="work" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured work"
          title={
            <>
              Systems behind <span className="text-gradient">real businesses</span>
            </>
          }
          intro="Production platforms I've engineered for clients and employers. The code is private; here's the problem and what I built."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1}>
              <SpotlightCard>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-accent-cyan">{c.kicker}</span>
                  <span className="font-display text-5xl font-bold text-white/[0.06] transition-colors group-hover:text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-3 text-2xl font-semibold">{c.title}</h3>
                <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Challenge</dt>
                    <dd className="mt-1 text-slate-400">{c.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">What I built</dt>
                    <dd className="mt-1 text-slate-300">{c.build}</dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-wrap gap-2">
                  {c.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
