import { Reveal } from "./Reveal";
import { skills } from "@/lib/portfolio-data";

export const Skills = () => {
  return (
    <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-border">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-16">
          02 — Toolkit
        </p>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-sm overflow-hidden">
        {skills.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.08}>
            <div className="bg-background p-8 h-full flex flex-col">
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="font-display text-xl">{group.category}</h3>
                <span className="font-mono text-[10px] text-muted-foreground">0{gi + 1}</span>
              </div>
              <ul className="space-y-3 flex-1">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-sm">
                    <span className="font-mono text-[10px] text-accent">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
