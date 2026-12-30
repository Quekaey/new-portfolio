import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { experience } from "../data/content";
import { Reveal, SectionHeading } from "./motion";

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I've <span className="text-gradient">built & shipped</span>
            </>
          }
          intro="From US legal-tech to Nigerian fintech and Turkish IoT, here's the work I've owned end to end."
        />

        <ol ref={listRef} className="relative ml-2 sm:ml-4">
          {/* Track + animated progress line */}
          <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-white/10" aria-hidden />
          <motion.span
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-accent via-accent-cyan to-accent"
          />

          {experience.map((r, i) => (
            <li key={r.company + r.period} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
              <span
                className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 ${
                  r.current ? "border-accent-cyan bg-accent-cyan shadow-[0_0_18px_4px_rgba(34,211,238,0.5)]" : "border-accent bg-ink-950"
                }`}
              />
              <Reveal delay={i * 0.03} className="card card-hover p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold sm:text-2xl">
                      {r.title} <span className="text-slate-500">·</span> <span className="text-gradient">{r.company}</span>
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{r.location}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 font-mono text-xs ${r.current ? "bg-accent-cyan/10 text-accent-cyan" : "bg-white/[0.04] text-slate-400"}`}>
                    {r.period}
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-slate-400">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {r.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
