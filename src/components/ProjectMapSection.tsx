import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import rwandaMap from "@/assets/rwanda-map.svg";
import { operations, projectAnchor } from "@/components/SiteOperationsSection";
import { useIsMobile } from "@/hooks/use-mobile";

type Area = {
  name: string;
  /** Pin position as % of the 800×600 map, worked out from the district's latitude and longitude. */
  x: number;
  y: number;
  note: string;
  /** Put the label above the pin when a neighbouring pin sits below it. */
  labelAbove?: boolean;
  /** Project names exactly as they appear in the project updates. */
  projects: string[];
};

const areas: Area[] = [
  {
    name: "Kigali City",
    x: 58.8, y: 49.7,
    labelAbove: true,
    note: "Gasabo, Kicukiro and Nyarugenge",
    projects: [
      "Abundio Energy Africa EV Charging Hub Project",
      "EcoRides Kigali Ltd EV Charging Projects",
      "EcoFleet EV Charging Station – Gahanga",
      "RENTCO AFRICA EV Charging Project",
      "EV Charging Infrastructure – Kunkundamahoro Site",
      "Le Printemps – Zindiro MV Line",
      "KABISA EV Charging",
      "Spiro Mega Stations",
      "Masaka – Bugesera Airport Road",
    ],
  },
  { name: "Bugesera", x: 58, y: 60.3, note: "Eastern Province", projects: ["Bugesera CRBC Quarry Project", "Masaka – Bugesera Airport Road"] },
  { name: "Kayonza", x: 74, y: 47.8, note: "Eastern Province", projects: ["KABISA EV Charging"] },
  { name: "Nyagatare", x: 67.1, y: 17.5, note: "Eastern Province", projects: [] },
  { name: "Ngororero", x: 40.1, y: 46.3, note: "Western Province", projects: [] },
  { name: "Kamonyi", x: 50, y: 54.3, note: "Southern Province", projects: [] },
  { name: "Karongi", x: 29.9, y: 55.8, note: "Western Province", projects: [] },
  { name: "Huye", x: 44.7, y: 83, note: "Southern Province", projects: [] },
  { name: "Rusizi", x: 13.1, y: 77, note: "Western Province", projects: [] },
];

const findProject = (client: string) => operations.find(op => op.client === client);

const AreaProjects = ({ area, onPick }: { area: Area; onPick: () => void }) => {
  const projects = area.projects.map(findProject).filter(op => op !== undefined);
  return (
    <>
      <p className="pr-8 text-[11px] uppercase tracking-[.2em] text-muted-foreground">{area.note}</p>
      <h3 className="mt-1 pr-8 font-display text-2xl font-light tracking-tight text-foreground">{area.name}</h3>
      {projects.length ? (
        <ul className="mt-4 max-h-[min(22rem,50vh)] space-y-2 overflow-y-auto pr-1">
          {projects.map(op => (
            <li key={op.client}>
              <a href={`#${projectAnchor(op.client)}`} onClick={onPick} className="group flex gap-3 rounded-lg border border-border bg-background/40 p-2 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <img src={op.photos[0]?.src} alt="" loading="lazy" className="h-12 w-16 shrink-0 rounded-md object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium leading-5 text-foreground">{op.client}</span>
                  {op.period && <span className="mt-0.5 block text-xs text-muted-foreground">{op.period}</span>}
                </span>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Earlier electrical works were delivered in this district. <a href="#contact" onClick={onPick} className="text-foreground underline underline-offset-4">Contact us</a> to learn more.</p>
      )}
    </>
  );
};

const ProjectMapSection = () => {
  const [openArea, setOpenArea] = useState<string | null>(null);
  // Phones have no room beside a pin, so the card opens below it there.
  const isMobile = useIsMobile();

  return (
    <section id="map" className="scroll-mt-24 border-b border-border py-24 md:py-32">
      <div className="container">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[.25em] text-muted-foreground">Project map</p>
          <h2 className="mt-4 font-display text-[clamp(3.25rem,7vw,7rem)] font-light leading-[.94] tracking-[-.055em]">Where we work</h2>
        </div>

        <div className="relative mx-auto aspect-[4/3] max-w-5xl overflow-hidden rounded-2xl border border-border bg-card/60">
          <img src={rwandaMap} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full opacity-60" loading="lazy" />
          {areas.map(item => {
            const isOpen = openArea === item.name;
            const count = item.projects.length;
            return (
              <Popover key={item.name} open={isOpen} onOpenChange={next => setOpenArea(next ? item.name : null)}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    aria-label={`${item.name}${count ? `: ${count} project${count > 1 ? "s" : ""}` : ""}`}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus-visible:outline-none"
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    <span className={`relative grid place-items-center rounded-full border-2 transition-all ${isOpen ? "h-6 w-6 border-white bg-[hsl(var(--glow-spark))]" : count ? "h-4 w-4 border-white/80 bg-[hsl(var(--glow-blue))] group-hover:scale-125" : "h-3 w-3 border-white/60 bg-muted-foreground group-hover:scale-125"} group-focus-visible:ring-2 group-focus-visible:ring-ring`}>
                      {count > 0 && <span className="map-pin-ring" aria-hidden="true" />}
                    </span>
                    <span className={`pointer-events-none absolute left-1/2 ${item.labelAbove ? "bottom-full" : "top-full"} -translate-x-1/2 whitespace-nowrap rounded bg-background/85 px-1.5 py-0.5 text-[10px] font-medium backdrop-blur sm:text-xs ${isOpen ? "text-foreground" : "hidden text-muted-foreground sm:block"}`}>{item.name}</span>
                  </button>
                </PopoverTrigger>
                <PopoverContent side={isMobile ? "bottom" : "right"} align="center" sideOffset={10} collisionPadding={{ top: 96, bottom: 16, left: 12, right: 12 }} className="relative w-[min(22rem,calc(100vw-24px))] rounded-xl border-border bg-card/95 p-4 shadow-elevated backdrop-blur-xl">
                  <button type="button" onClick={() => setOpenArea(null)} aria-label={`Close ${item.name}`} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                  <AreaProjects area={item} onPick={() => setOpenArea(null)} />
                </PopoverContent>
              </Popover>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectMapSection;
