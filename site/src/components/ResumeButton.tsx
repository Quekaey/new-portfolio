import { AnimatePresence, motion, type MotionStyle } from "framer-motion";
import { ChevronDown, Download, FileText, FileType2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { resume } from "../data/content";

/** Approximate rendered height of the menu, in px. */
const MENU_HEIGHT = 170;
const MENU_WIDTH = 240;
const GAP = 8;
const EDGE = 12;

type Props = { variant?: "primary" | "ghost"; size?: "sm" | "md"; label?: string; align?: "left" | "right" };

export default function ResumeButton({ variant = "primary", size = "md", label = "Download Resume", align = "left" }: Props) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ style: MotionStyle; up: boolean } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // The menu renders in a portal at the end of <body>, so no section's stacking or clipping can hide it.
  // It is placed against the button, opening upward when there isn't room below.
  const place = () => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const width = Math.min(MENU_WIDTH, vw - EDGE * 2);
    const below = window.innerHeight - r.bottom;
    const up = below < MENU_HEIGHT + GAP && r.top > below;
    const left = Math.min(Math.max(align === "right" ? r.right - width : r.left, EDGE), vw - width - EDGE);
    setPos({
      up,
      style: { position: "fixed", left, width, ...(up ? { bottom: window.innerHeight - r.top + GAP } : { top: r.bottom + GAP }) },
    });
  };

  const toggle = () => {
    if (!open) place();
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!ref.current?.contains(t) && !menuRef.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // A fixed menu would drift away from its button, so close it when the page moves.
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);

  const options = [
    { href: resume.pdf, label: "PDF document", ext: ".pdf", Icon: FileText },
    { href: resume.docx, label: "Word document", ext: ".docx", Icon: FileType2 },
  ];

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
        className={`${variant === "primary" ? "btn-primary" : "btn-ghost"} ${size === "sm" ? "!px-4 !py-2 text-xs" : ""}`}
      >
        <Download size={size === "sm" ? 14 : 16} />
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {createPortal(
        <AnimatePresence>
          {open && pos && (
            <motion.div
              ref={menuRef}
              role="menu"
              style={pos.style}
              initial={{ opacity: 0, y: pos.up ? 6 : -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: pos.up ? 6 : -6, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="z-[80] overflow-hidden rounded-xl border border-white/10 bg-ink-800/95 p-1.5 shadow-2xl backdrop-blur-xl"
            >
              <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">Choose a format</p>
              {options.map(({ href, label, ext, Icon }) => (
                <a
                  key={ext}
                  role="menuitem"
                  href={href}
                  download
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-200 transition hover:bg-white/[0.06]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-accent/15 text-accent">
                    <Icon size={16} />
                  </span>
                  <span className="flex-1">{label}</span>
                  <span className="font-mono text-xs text-slate-500">{ext}</span>
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
