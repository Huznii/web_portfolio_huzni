import { socials } from "@/lib/portfolio-data";

export const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="overflow-hidden py-16 border-b border-border">
        <div className="flex animate-marquee whitespace-nowrap font-display text-[clamp(4rem,12vw,10rem)] leading-none font-light">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="px-8">
              Available 2026 <em className="italic text-accent">·</em> Available 2026 <em className="italic text-accent">·</em>
            </span>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
        <p className="font-mono text-xs">© 2026 Huzni Muhammad — Designed & built with care.</p>
        <div className="flex gap-6">
          {socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="story-link text-xs uppercase tracking-widest font-mono">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
