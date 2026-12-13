import { Award, GraduationCap } from "lucide-react";
import { awards, education } from "../data/content";
import { Reveal, SectionHeading } from "./motion";

export default function Recognition() {
  return (
    <section aria-labelledby="recognition" className="section pt-0">
      <div className="container-x">
        <SectionHeading eyebrow="Recognition" title={<span id="recognition">Awards & education</span>} />
        <div className="grid gap-4 md:grid-cols-3">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1} className="card card-hover relative overflow-hidden p-7">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/10 blur-2xl" />
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-400/10 text-amber-300">
                <Award size={20} />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{a.title}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {a.org} · <span className="font-mono">{a.year}</span>
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="card card-hover relative overflow-hidden p-7">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/15 blur-2xl" />
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
              <GraduationCap size={20} />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{education.degree}</h3>
            <p className="mt-1 text-sm text-slate-400">{education.school}</p>
            <p className="mt-1 text-sm text-slate-500">
              {education.honours} · <span className="font-mono">{education.period}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
