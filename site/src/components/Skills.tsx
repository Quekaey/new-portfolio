import { motion } from "framer-motion";
import { skillGroups } from "../data/content";
import { Reveal, SectionHeading } from "./motion";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Toolkit"
          title={
            <>
              The <span className="text-gradient">stack</span> I work in
            </>
          }
          intro="Comfortable across the whole product surface, from database schema to pixel, and from CI pipeline to production server."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={(gi % 3) * 0.08} className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold">{g.title}</h3>
                <span className="font-mono text-xs text-slate-600">{String(gi + 1).padStart(2, "0")}</span>
              </div>
              <motion.ul
                className="mt-5 flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }}
              >
                {g.items.map((s) => (
                  <motion.li
                    key={s}
                    variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                    className="chip transition-colors hover:border-accent/50 hover:text-white"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
