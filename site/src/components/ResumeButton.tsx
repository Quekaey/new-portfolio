import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, FileText, FileType2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resume } from "../data/content";

type Props = { variant?: "primary" | "ghost"; size?: "sm" | "md"; label?: string; align?: "left" | "right" };

export default function ResumeButton({ variant = "primary", size = "md", label = "Download Resume", align = "left" }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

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
        onClick={() => setOpen((o) => !o)}
        className={`${variant === "primary" ? "btn-primary" : "btn-ghost"} ${size === "sm" ? "!px-4 !py-2 text-xs" : ""}`}
      >
        <Download size={size === "sm" ? 14 : 16} />
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className={`absolute z-50 mt-2 w-60 overflow-hidden rounded-xl border border-white/10 bg-ink-800/95 p-1.5 shadow-2xl backdrop-blur-xl ${align === "right" ? "right-0" : "left-0"}`}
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
      </AnimatePresence>
    </div>
  );
}
