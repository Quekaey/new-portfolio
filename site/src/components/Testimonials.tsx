import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "../data/content";
import { Reveal, SectionHeading, ease } from "./motion";

const items = testimonials.filter((t) => t.show !== false);
const DURATION = 7000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i: number) => setIndex((i + items.length) % items.length);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [index, paused]);

  const t = items[index];

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section pt-0">
      <div className="container-x">
        <SectionHeading
          eyebrow="Kind words"
          title={
            <span id="reviews-title">
              What people say about <span className="text-gradient">working with me</span>
            </span>
          }
        />

        <Reveal>
          <div
            className="card relative overflow-hidden p-6 sm:p-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" />
            <Quote aria-hidden className="absolute right-6 top-6 h-20 w-20 text-white/[0.04] sm:right-10 sm:top-10 sm:h-28 sm:w-28" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="min-h-[260px] sm:min-h-[220px]" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.figure
                    key={t.name}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <blockquote className="font-display text-xl font-medium leading-relaxed text-slate-100 sm:text-2xl lg:text-[1.7rem] lg:leading-snug">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4">
                      <img src={t.image} alt={t.name} loading="lazy" className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/50 ring-offset-2 ring-offset-ink-900" />
                      <div>
                        <p className="font-semibold text-white">{t.name}</p>
                        <p className="text-sm text-slate-400">{t.role}</p>
                      </div>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* Reviewer picker */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 lg:w-[210px] lg:justify-end">
                {items.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show review from ${r.name}`}
                    aria-current={i === index}
                    className="relative rounded-full"
                  >
                    <img
                      src={r.image}
                      alt=""
                      loading="lazy"
                      className={`h-10 w-10 rounded-full object-cover transition sm:h-12 sm:w-12 duration-300 ${i === index ? "scale-110 opacity-100" : "opacity-40 grayscale hover:opacity-80 hover:grayscale-0"}`}
                    />
                    {i === index && (
                      <motion.span layoutId="review-ring" className="absolute -inset-1 rounded-full border-2 border-accent-cyan" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Controls + progress */}
            <div className="relative mt-10 flex items-center gap-4">
              <div className="flex gap-2">
                <button type="button" onClick={() => go(index - 1)} aria-label="Previous review" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-accent/50 hover:text-white">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" onClick={() => go(index + 1)} aria-label="Next review" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-accent/50 hover:text-white">
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="h-px flex-1 overflow-hidden bg-white/10">
                <motion.div
                  key={`${index}-${paused}`}
                  className="h-full origin-left bg-gradient-to-r from-accent to-accent-cyan"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }}
                />
              </div>
              <span className="font-mono text-xs text-slate-500">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
