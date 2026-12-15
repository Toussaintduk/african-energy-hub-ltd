import { ArrowDown, ArrowUpRight } from "lucide-react";

// Light pulses travel along the hero grid lines; `line` is the grid line each one follows.
const GRID = 72;
const pulses = [
  { axis: "x", line: 2, duration: 9, delay: 0 },
  { axis: "x", line: 9, duration: 11, delay: 3 },
  { axis: "x", line: 11, duration: 8, delay: 6 },
  { axis: "y", line: 2, duration: 8, delay: 1.5 },
  { axis: "y", line: 4, duration: 10, delay: 5 },
  { axis: "y", line: 17, duration: 9, delay: 4 },
] as const;

const HeroSection = () => (
  <section id="home" className="relative flex min-h-screen items-center overflow-hidden border-b border-border pt-20">
    <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] [background-size:72px_72px]" />
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {pulses.map(pulse => (
        <span key={`${pulse.axis}-${pulse.line}`} className={`live-pulse live-pulse-${pulse.axis}`} style={{ [pulse.axis === "x" ? "top" : "left"]: pulse.line * GRID - 1, animationDuration: `${pulse.duration}s`, animationDelay: `${pulse.delay}s` }} />
      ))}
    </div>
    <div className="container relative z-10 flex min-h-[calc(100vh-5rem)] flex-col justify-center py-16">
      <p className="mb-8 text-center text-xs uppercase tracking-[0.28em] text-foreground/70">Electrical infrastructure · Rwanda</p>
      <h1 className="mx-auto max-w-7xl text-center font-display text-[clamp(4rem,10vw,10rem)] font-light leading-[0.84] tracking-[-0.075em] text-foreground">Powering Rwanda's energy future</h1>
      <p className="mx-auto mt-10 max-w-4xl text-center text-base font-light leading-relaxed text-foreground/75 md:text-xl">African Energy Hub Ltd is a Rwandan-registered company under the Rwanda Development Board, specializing in the supply, installation and maintenance of electrical infrastructure across Low Voltage to High Voltage systems and EV charger installation.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#operations" className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80">Explore our work <ArrowUpRight className="h-4 w-4" /></a>
        <a href="#services" className="inline-flex items-center rounded-full bg-muted px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-border">Our services</a>
      </div>
      <div className="mt-auto flex justify-center pt-16 text-xs text-muted-foreground">
        <a href="#about" aria-label="Scroll to About Us" className="grid h-11 w-11 place-items-center rounded-full border border-muted-foreground/50 transition-colors hover:border-foreground hover:text-foreground"><ArrowDown className="h-4 w-4" /></a>
      </div>
    </div>
  </section>
);

export default HeroSection;
