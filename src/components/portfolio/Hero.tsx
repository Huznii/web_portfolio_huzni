import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import portrait from "@/assets/about1.png";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grain bg-warm-glow">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 pt-32 pb-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8 flex items-center gap-3"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
            Available for work — 2026
          </motion.p>

          <h1 className="font-display text-[clamp(2.5rem,7.5vw,7rem)] leading-[0.95] tracking-tight font-light">
            {["Designer", "&", "Developer"].map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: [0.65, 0, 0.35, 1] }}
                className="block"
              >
                {word === "&" ? <em className="italic text-accent font-normal">{word}</em> : word}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 space-y-8"
          >
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              {profile.tagline} I'm <span className="text-foreground">{profile.name}</span>, currently shaping product at Linear.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#work" className="group inline-flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full text-sm font-medium hover:bg-accent transition-colors duration-300">
                View selected work
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-full text-sm font-medium hover:border-foreground transition-colors duration-300">
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
          className="lg:col-span-4 relative hidden lg:block"
        >
          <div className="relative aspect-[3/4] rounded-sm overflow-hidden border border-border">
            <img
              src={portrait}
              alt={`${profile.name} portrait`}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute -bottom-4 -left-4 bg-background border border-border rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
          >
            ↳ {profile.location}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.6 }}
            className="absolute -top-3 -right-3 w-16 h-16 rounded-full bg-accent text-background flex items-center justify-center font-display text-xs text-center leading-tight rotate-12"
          >
            Open<br />to work
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <ArrowDown size={14} className="animate-bounce-slow" />
      </motion.div>
    </section>
  );
};
