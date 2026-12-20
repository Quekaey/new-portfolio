import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav } from "../data/content";
import ResumeButton from "./ResumeButton";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled ? "mx-3 border border-white/10 bg-ink-900/70 shadow-2xl shadow-black/40 backdrop-blur-xl sm:mx-auto" : "border border-transparent"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Felix Udeine, back to top">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-cyan font-display text-sm font-bold text-white transition-transform group-hover:rotate-12">
            FU
          </span>
          <span className="hidden font-display text-sm font-semibold text-slate-100 sm:block">Felix Udeine</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === id ? "text-white" : "text-slate-400 hover:text-slate-100"}`}
            >
              {active === id && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ResumeButton size="sm" label="Resume" align="right" />
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-200 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink-950/95 px-6 pb-10 pt-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex justify-end">
              <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            <nav className="mt-10 flex flex-col gap-2" aria-label="Mobile">
              {nav.map(({ id, label }, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="border-b border-white/5 py-4 font-display text-3xl font-semibold text-slate-100"
                >
                  {label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto">
              <ResumeButton />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
