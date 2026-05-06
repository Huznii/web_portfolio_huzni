import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";

const categories = ["All", "Web", "Mobile", "Brand"];

export const Projects = () => {
  const [filter, setFilter] = useState("All");
  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="work" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-border">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              03 — Selected Work
            </p>
            <h2 className="font-display text-5xl md:text-7xl font-light leading-none">
              Recent <em className="italic text-accent">projects</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest border transition-all duration-300 ${
                  filter === c
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <motion.div layout className="grid md:grid-cols-2 gap-8 md:gap-12">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.a
              layout
              key={p.id}
              href={p.liveUrl}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.65, 0, 0.35, 1] }}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-sm bg-secondary aspect-[4/3]">
                <img
                  src={p.image}
                  alt={p.title}
                  width={1280}
                  height={896}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl mb-1">{p.title}</h3>
                  <p className="text-muted-foreground text-sm">{p.description}</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">{p.year}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {p.tags.map((t) => (
                  <span key={t} className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground border border-border px-2 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
