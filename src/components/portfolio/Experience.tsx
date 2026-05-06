import { Reveal } from "./Reveal";
import { experience } from "@/lib/portfolio-data";

export const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-border">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-16">
          04 — Experience
        </p>
      </Reveal>
      <div className="space-y-px">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.05}>
            <div className="group grid grid-cols-12 gap-4 py-8 border-t border-border hover:border-foreground transition-colors duration-500">
              <div className="col-span-12 md:col-span-3 font-mono text-xs uppercase tracking-widest text-muted-foreground pt-1">
                {e.period}
              </div>
              <div className="col-span-12 md:col-span-5">
                <h3 className="font-display text-2xl md:text-3xl">{e.role}</h3>
                <p className="text-accent mt-1">{e.company}</p>
              </div>
              <p className="col-span-12 md:col-span-4 text-muted-foreground leading-relaxed">
                {e.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
