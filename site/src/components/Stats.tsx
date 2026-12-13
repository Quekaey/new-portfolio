import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "../data/content";
import { Reveal } from "./motion";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val}
      <span className="text-gradient">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-label="Highlights" className="container-x py-16">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="bg-ink-950 p-7 sm:p-9">
            <p className="font-display text-4xl font-semibold text-white sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-slate-400">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
