import { useState } from "react";
import { z } from "zod";
import { Reveal } from "./Reveal";
import { profile, socials } from "@/lib/portfolio-data";
import { ArrowUpRight, Check } from "lucide-react";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

export const Contact = () => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSent(true);
    trackEvent("Contact Form Submit");
    toast.success("Message sent — I'll be in touch soon.");
  };

  return (
    <section id="contact" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto border-t border-border bg-warm-glow">
      <div className="grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">
              05 — Contact
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-5xl md:text-7xl font-light leading-[0.95]">
              Let's make<br />something <em className="italic text-accent">good</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-12 space-y-6 text-muted-foreground">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest mb-1">Email</div>
                <a href={`mailto:${profile.email}`} className="text-foreground story-link">{profile.email}</a>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest mb-1">Based in</div>
                <p className="text-foreground">{profile.location}</p>
              </div>
              <div className="flex gap-6 pt-4">
                {socials.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="text-sm story-link">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="space-y-8">
            <Field label="Your name" name="name" />
            <Field label="Email" name="email" type="email" />
            <Field label="Message" name="message" textarea />
            <button
              type="submit"
              disabled={loading || sent}
              className="group inline-flex items-center gap-2 bg-foreground text-background px-7 py-4 rounded-full text-sm font-medium hover:bg-accent transition-all duration-300 disabled:opacity-60"
            >
              {sent ? (<><Check size={16} /> Sent</>) : loading ? "Sending…" : (<>Send message <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>)}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

const Field = ({ label, name, type = "text", textarea = false }: { label: string; name: string; type?: string; textarea?: boolean }) => (
  <label className="block group">
    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
    {textarea ? (
      <textarea
        name={name}
        rows={4}
        maxLength={1000}
        required
        className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg resize-none transition-colors"
      />
    ) : (
      <input
        name={name}
        type={type}
        maxLength={255}
        required
        className="mt-2 w-full bg-transparent border-b border-border focus:border-foreground outline-none py-3 text-lg transition-colors"
      />
    )}
  </label>
);
