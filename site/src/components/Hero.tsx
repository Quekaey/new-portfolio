import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { Fragment, useRef } from "react";
import { marquee, profile, socials } from "../data/content";
import { socialIcon } from "./icons";
import { Magnetic, ease } from "./motion";
import ResumeButton from "./ResumeButton";

// Multi-word entries never break across lines; this keeps "and" off a line of its own.
// The last entry gets the gradient highlight.
const words = ["Building", "software", "that", "ships,", "scales and", "delivers results."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28">
      {/* Ambient background */}
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-accent/25 blur-[140px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-accent-cyan/15 blur-[140px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ opacity: fade }} className="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.9fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for remote roles
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.2 }}
            className="mt-7 font-mono text-sm text-slate-400"
          >
            Hi, I'm <span className="text-slate-100">{profile.name}</span>, a {profile.role}
          </motion.p>

          <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-1 align-top">
                  <motion.span
                    className={`inline-block ${i === words.length - 1 ? "text-gradient animate-shine" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.06 }}
                  >
                    {w}
                  </motion.span>
                </span>
                {/* A real space, so screen readers and search engines read separate words. */}
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.85 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#work" className="btn-primary">
                View my work <ArrowRight size={16} />
              </a>
            </Magnetic>
            <ResumeButton variant="ghost" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-10 flex items-center gap-5"
          >
            <div className="flex gap-2">
              {socials.map(({ name, href }) => {
                const Icon = socialIcon[name];
                return (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
            <span className="hidden items-center gap-1.5 text-sm text-slate-500 sm:flex">
              <MapPin size={14} /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.4 }}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-ink-700 to-ink-900">
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-accent/30 via-accent/5 to-transparent" />
            <div className="absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-cyan/20 blur-3xl" />
            <img
              src="/profile.png"
              alt="Portrait of Felix Udeine"
              className="absolute inset-x-0 bottom-0 mx-auto h-[94%] object-contain object-bottom"
              loading="eager"
            />
          </div>

          <motion.div
            className="card absolute -left-6 top-10 hidden px-4 py-3 shadow-2xl shadow-black/40 sm:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Experience</p>
            <p className="font-display text-2xl font-semibold text-white">6+ yrs</p>
          </motion.div>
          <motion.div
            className="card absolute -right-4 bottom-14 hidden px-4 py-3 shadow-2xl shadow-black/40 sm:block"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Now building</p>
            <p className="text-sm font-semibold text-white">RON & e-signature @ Notairex</p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Tech marquee */}
      <div className="relative mt-20 border-y border-white/5 bg-white/[0.015] py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-lg text-slate-500">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-12">
              {t} <span className="text-accent/60">✦</span>
            </span>
          ))}
        </div>
      </div>

      <a href="#about" className="absolute bottom-24 right-8 hidden items-center gap-2 font-mono text-xs text-slate-500 hover:text-slate-200 xl:flex">
        Scroll <ArrowDownRight size={14} />
      </a>
    </section>
  );
}
