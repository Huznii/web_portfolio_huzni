import { Reveal } from "./Reveal";
import { stats } from "@/lib/portfolio-data";
import portrait from "@/assets/profil.png";
import { Download } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-16">
          01 — About
        </p>
      </Reveal>
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
            <img src={portrait} alt={`Portrait of Alex Mercer`} className="w-full h-full object-cover grayscale" width={896} height={1152} loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </Reveal>
        <div className="lg:col-span-7 lg:pt-8">
          <Reveal>
            <h2 className="font-display text-4xl md:text-6xl font-light leading-tight mb-10">
              I design products people <em className="italic text-accent">actually</em> use, and I write the code that ships them.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed max-w-2xl">
              <p>
                For nearly a decade I've worked across the design–engineering seam — at design-led companies and as an independent. My work tends toward the calm, the typographic, and the deliberate.
              </p>
              <p>
                When I'm not at a screen, I'm probably reading, walking, or making espresso for the third time today.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <a href="#" className="mt-10 inline-flex items-center gap-2 border border-border px-5 py-3 rounded-full text-sm hover:border-foreground transition-colors">
              <Download size={14} /> Download resume
            </a>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-border">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div>
                  <div className="font-display text-4xl md:text-5xl font-light">{s.value}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-2">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
