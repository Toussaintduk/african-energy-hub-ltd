import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const milestones = [
  { period: "2022", projects: 10, x: 70, y: 264 },
  { period: "2025", projects: 21, x: 280, y: 225 },
  { period: "Early 2026", projects: 33, x: 490, y: 182 },
  { period: "Nov 2026", projects: 61, x: 700, y: 82 },
  { period: "Dec 2026", projects: 67, x: 930, y: 60 },
];

const MilestonesSection = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section id="milestones" className="overflow-hidden border-b border-border py-24 md:py-32">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1fr_.65fr] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[.25em] text-muted-foreground">Company profile 2026</p>
            <h2 className="mt-4 max-w-5xl font-display text-[clamp(4rem,9vw,8.5rem)] font-light leading-[.9] tracking-[-.07em]">Project growth milestones</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground lg:justify-self-end">A five-year growth story—from 10 projects in 2022 to 67 projects delivered or underway by December 2026.</p>
        </div>

        <div className="mt-16 border-y border-border py-8 md:py-12">
          <svg viewBox="0 0 1000 340" role="img" aria-labelledby="milestone-title milestone-desc" className="h-auto w-full overflow-visible">
            <title id="milestone-title">African Energy Hub cumulative project growth</title>
            <desc id="milestone-desc">Projects increased from 10 in 2022 to 21 in 2025, 33 in early 2026, 61 in November 2026 and 67 in December 2026.</desc>
            {[60, 140, 220, 300].map(y => <line key={y} x1="55" x2="950" y1={y} y2={y} stroke="hsl(var(--border))" strokeWidth="1" />)}
            <motion.path
              d="M70 264 L280 225 L490 182 L700 82 L930 60"
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reducedMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: .45 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
            {milestones.map((item, index) => (
              <motion.g key={item.period} initial={reducedMotion ? false : { opacity: 0, scale: .65 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: .45 }} transition={{ delay: .25 + index * .22, duration: .45 }} style={{ transformOrigin: `${item.x}px ${item.y}px` }}>
                <circle cx={item.x} cy={item.y} r="11" fill="hsl(var(--background))" stroke="hsl(var(--foreground))" strokeWidth="4" />
                <text x={item.x} y={item.y - 28} textAnchor="middle" fill="hsl(var(--foreground))" fontSize="24" fontWeight="500">{item.projects}</text>
                <text x={item.x} y="330" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="15">{item.period}</text>
              </motion.g>
            ))}
          </svg>
        </div>

        <div className="grid border-b border-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["58", "completed projects"],
            ["9", "projects ongoing"],
            ["13", "districts reached"],
            ["23", "EV charging projects"],
          ].map(([value, label], index) => (
            <motion.div key={label} initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .5 }} transition={{ delay: index * .08 }} className="border-t border-border px-5 py-8 sm:border-r lg:border-t-0 lg:py-10">
              <div className="flex items-start justify-between"><strong className="font-display text-5xl font-light md:text-6xl">{value}</strong><ArrowUpRight className="h-4 w-4 text-muted-foreground" /></div>
              <p className="mt-3 text-xs uppercase tracking-[.16em] text-muted-foreground">{label}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Source: African Energy Hub Company Profile 2026, pages 3, 7 and 13.</p>
      </div>
    </section>
  );
};

export default MilestonesSection;
