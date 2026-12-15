import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Package, Wrench, Settings, Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import activityInstallation from "@/assets/activity-installation.jpg";
import activityMaintenance from "@/assets/activity-maintenance.jpg";
import activityTrading from "@/assets/activity-trading.jpg";

const services = [
  { icon: Package, num: "01", title: "Trading & Supply", desc: "Transformers, switchgear, protection equipment, cables and conductors for dependable electrical infrastructure.", image: activityTrading },
  { icon: Wrench, num: "02", title: "Installation & Commissioning", desc: "Professional installation of transformers, substations, wiring systems and energy metering solutions.", image: activityInstallation },
  { icon: Settings, num: "03", title: "Maintenance Services", desc: "Preventive and corrective maintenance, spare parts supply and ongoing technical support.", image: activityMaintenance },
];

const ServicesSection = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const serviceViewerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const showService = (index: number) => {
    api?.scrollTo(index);
    window.requestAnimationFrame(() => {
      serviceViewerRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
    });
  };
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update(); api.on("select", update);
    return () => { api.off("select", update); };
  }, [api]);

  useEffect(() => {
    if (!api || !playing || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => api.scrollNext(), 5000);
    return () => window.clearInterval(timer);
  }, [api, playing, hovered, focused, reducedMotion, selected]);

  return (
    <section id="services" className="border-b border-border py-24 md:py-32">
      <div className="container">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="text-xs uppercase tracking-[.25em] text-muted-foreground">What we do</p><h2 className="mt-3 font-display text-[clamp(4.5rem,11vw,10rem)] font-light leading-none tracking-[-.07em]">Services</h2></div>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">Integrated electrical infrastructure support from material supply through commissioning and long-term maintenance.</p>
        </div>
        <Carousel
          setApi={setApi}
          opts={{ loop: true }}
          aria-label="African Energy Hub services"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        >
          <CarouselContent ref={serviceViewerRef}>
            {services.map(service => (
              <CarouselItem key={service.num}>
                <article className="grid overflow-hidden border border-border bg-card lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,.8fr)]">
                  <div className="flex h-[260px] items-center justify-center bg-background sm:h-[360px] lg:h-[420px]">
                    <img src={service.image} alt={service.title} loading="lazy" className="h-full w-full object-contain" />
                  </div>
                  <div className="flex min-h-[260px] flex-col justify-between p-7 sm:min-h-[320px] md:p-10 lg:min-h-0">
                    <div className="flex items-start justify-between"><span className="text-sm text-muted-foreground">{service.num} / 03</span><service.icon className="h-6 w-6 text-muted-foreground" /></div>
                    <div className="mt-10 lg:mt-0"><h3 className="font-display text-3xl font-light leading-tight tracking-tight md:text-5xl">{service.title}</h3><p className="mt-5 text-sm leading-7 text-muted-foreground md:text-base">{service.desc}</p></div>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Choose a service">
              {services.map((service, index) => (
                <button key={service.num} type="button" onClick={() => showService(index)} aria-pressed={selected === index} className={`rounded-full border px-4 py-2 text-xs transition-colors ${selected === index ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"}`}>
                  {service.num} · {service.title}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={() => api?.scrollPrev()} aria-label="Previous service" className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"><ArrowLeft className="h-4 w-4" /></button>
              <button type="button" onClick={() => api?.scrollNext()} aria-label="Next service" className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"><ArrowRight className="h-4 w-4" /></button>
              {!reducedMotion && <button type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pause services slideshow" : "Play services slideshow"} className="ml-1 grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>}
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default ServicesSection;
