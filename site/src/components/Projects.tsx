import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "../data/content";
import { GitHubIcon } from "./icons";
import { Reveal } from "./motion";

const filters = ["All", "Client", "Web App", "UI/UX"] as const;
type Filter = (typeof filters)[number];

function ProjectCard({ p }: { p: Project }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const primary = p.live ?? p.code;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <a href={primary} target="_blank" rel="noreferrer" className="relative block aspect-[16/10] overflow-hidden bg-ink-800" aria-label={`Open ${p.title}`}>
        <img
          src={p.image}
          alt={`${p.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-ink-950/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-300 backdrop-blur">
          {p.category}
        </span>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{p.title}</h3>
          <div className="flex shrink-0 gap-1.5">
            {p.code && (
              <a href={p.code} target="_blank" rel="noreferrer" aria-label={`${p.title} source`} className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:text-white">
                <GitHubIcon width={14} height={14} />
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live`} className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:border-accent hover:bg-accent hover:text-white">
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="font-mono text-[11px] text-slate-500">
              #{t.replace(/\s+/g, "")}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const filtered = projects.filter((p) => filter === "All" || p.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, 9);

  return (
    <section aria-labelledby="projects-title" className="section pt-0">
      <div className="container-x">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent-cyan/60" />
              Projects
            </span>
            <h2 id="projects-title" className="h2">
              More things I've <span className="text-gradient">made</span>
            </h2>
          </div>
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.02] p-1">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${filter === f ? "text-white" : "text-slate-400 hover:text-slate-200"}`}
              >
                {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent/80 to-accent-cyan/70" />}
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > 9 && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShowAll((s) => !s)} className="btn-ghost">
              {showAll ? "Show fewer" : `Show all ${filtered.length} projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
