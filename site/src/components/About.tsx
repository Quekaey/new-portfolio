import { Bot, Building2, CreditCard, Scale } from "lucide-react";
import { profile } from "../data/content";
import { Reveal, SectionHeading } from "./motion";

const icons = [CreditCard, Scale, Building2, Bot];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="About"
            title={
              <>
                Engineer first. <span className="text-gradient">Product-minded</span> always.
              </>
            }
          />
          {profile.summary.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <p className="mb-5 text-lg leading-relaxed text-slate-400">{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-4 self-end sm:grid-cols-2">
          {profile.focus.map((f, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={f.title} delay={i * 0.1} className="card card-hover group p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-cyan/10 text-accent-cyan transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
