import { ArrowUp } from "lucide-react";
import { profile, socials } from "../data/content";
import { socialIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}. Designed & engineered with care.
        </p>
        <div className="flex items-center gap-2">
          {socials.map(({ name, href }) => {
            const Icon = socialIcon[name];
            return (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid h-9 w-9 place-items-center rounded-full text-slate-500 transition hover:text-white">
                <Icon width={16} height={16} />
              </a>
            );
          })}
          <a href="#top" aria-label="Back to top" className="ml-2 grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:text-white">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
