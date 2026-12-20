import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import { useState } from "react";
import { liveWorks, type LiveWork } from "../data/content";
import { Reveal, SectionHeading } from "./motion";

const filters = ["All", "Platforms", "Business", "Ecommerce & Booking", "Tech & IT"] as const;
type Filter = (typeof filters)[number];

const countries = new Set(liveWorks.map((w) => w.region).filter((r) => r !== "International")).size;

/** Tall page screenshot that scrolls to the bottom while the card is hovered. */
function Preview({ work, eager = false }: { work: LiveWork; eager?: boolean }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
      {/* Screenshots are 960×1500, so the image is 2.5× the frame's height; -60% shows its bottom. */}
      <img
        src={work.image}
        alt={`${work.title} website screenshot`}
        loading={eager ? "eager" : "lazy"}
        className="absolute inset-x-0 top-0 w-full transition-transform duration-[4000ms] ease-in-out group-hover:-translate-y-[60%]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
      <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-ink-950/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-300 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
      </span>
    </div>
  );
}

function FeaturedCard({ work, index }: { work: LiveWork; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <a href={work.url} target="_blank" rel="noreferrer" aria-label={`Visit ${work.title}`}>
        <Preview work={work} eager={index < 2} />
      </a>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-xs uppercase tracking-widest text-accent-cyan">
          {String(index + 1).padStart(2, "0")} · {work.region} · {work.type}
        </p>
        <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{work.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-400">{work.description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {work.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          <a
            href={work.url}
            target="_blank"
            rel="noreferrer"
            className="-my-2.5 inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-white transition hover:text-accent-cyan"
          >
            Visit live site <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function CompactCard({ work }: { work: LiveWork }) {
  return (
    <motion.a
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      href={work.url}
      target="_blank"
      rel="noreferrer"
      className="card card-hover group flex flex-col overflow-hidden"
    >
      <Preview work={work} />
      <div className="flex flex-1 items-start justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] uppercase tracking-widest text-slate-500">
            {work.region} · {work.type}
          </p>
          <h3 className="mt-1 text-base font-semibold">{work.title}</h3>
          <p className="mt-1 text-xs text-slate-500">{work.tags.join(" · ")}</p>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-slate-400 transition group-hover:border-accent group-hover:bg-accent group-hover:text-white">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </motion.a>
  );
}

export default function LiveWorks() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = liveWorks.filter((w) => filter === "All" || w.group === filter);
  // With no filter, the four featured sites get large cards; filtered views use one uniform grid.
  const featured = filter === "All" ? shown.filter((w) => w.featured) : [];
  const rest = filter === "All" ? shown.filter((w) => !w.featured) : shown;

  return (
    <section id="live" className="section pt-0">
      <div className="container-x">
        <SectionHeading
          eyebrow="Live works"
          title={
            <>
              Websites running <span className="text-gradient">in production</span>
            </>
          }
          intro={`Client sites I've built and delivered for businesses across ${countries} countries, from fintech and marketplaces to ecommerce, travel booking, industrial and IT services. Every link opens the real, live site.`}
        />

        <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Filter live works" className="flex flex-wrap gap-1 rounded-2xl sm:rounded-full border border-white/10 bg-white/[0.02] p-1">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${filter === f ? "text-white" : "text-slate-400 hover:text-slate-200"}`}
              >
                {filter === f && <motion.span layoutId="live-filter-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-accent/80 to-accent-cyan/70" />}
                {f}
              </button>
            ))}
          </div>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Globe size={15} /> {shown.length} live {shown.length === 1 ? "site" : "sites"}
          </p>
        </Reveal>

        {featured.length > 0 && (
          <motion.div layout className="mb-5 grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {featured.map((w, i) => (
                <FeaturedCard key={w.url} work={w} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {rest.map((w) => (
              <CompactCard key={w.url} work={w} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
