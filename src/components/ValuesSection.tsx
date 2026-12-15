const values = [
  ["01", "Professionalism", "Disciplined project delivery and accountable service."],
  ["02", "Innovation & sustainability", "Future-ready infrastructure with responsible choices."],
  ["03", "Quality assurance", "Safe, compliant work at every project stage."],
  ["04", "Integrity & transparency", "Clear communication and honest partnerships."],
  ["05", "Customer focus", "Solutions shaped around real operational needs."],
];

const ValuesSection = () => (
  <section className="border-b border-border py-24 md:py-32">
    <div className="container">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start"><p className="text-xs uppercase tracking-[.25em] text-muted-foreground">Guiding principles</p><h2 className="mt-5 font-display text-[clamp(5rem,12vw,11rem)] font-light leading-[.82] tracking-[-.08em]">Values</h2></div>
        <div className="divide-y divide-border border-y border-border">
          {values.map(([num, title, desc]) => (
            <article key={num} className="grid gap-4 py-8 sm:grid-cols-[50px_1fr]">
              <span className="text-xs text-muted-foreground">{num}</span>
              <div><h3 className="font-display text-2xl font-light text-muted-foreground md:text-4xl">{title}</h3><p className="mt-3 max-w-md text-sm leading-6 text-foreground/80">{desc}</p></div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ValuesSection;
