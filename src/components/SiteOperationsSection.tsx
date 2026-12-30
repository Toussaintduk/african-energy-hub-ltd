import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import spiroStation from "@/assets/site-spiro-station.jpg";
import spiroDistribution from "@/assets/site-spiro-distribution.jpg";
import spiroMvLine from "@/assets/site-spiro-mv-line.jpg";
import kabisaSign from "@/assets/site-kabisa-sign.jpg";
import kabisaCharger from "@/assets/site-kabisa-charger.jpg";
import kabisaWiring from "@/assets/site-kabisa-wiring.jpg";
import kabisaDepot from "@/assets/site-kabisa-depot.jpg";
import kabisaCanopy from "@/assets/site-kabisa-canopy.jpg";
import masakaCable from "@/assets/site-masaka-cable.jpg";
import masakaPole from "@/assets/site-masaka-pole.jpg";
import masakaCrane from "@/assets/site-masaka-crane.jpg";
import masakaHardware from "@/assets/site-masaka-hardware.jpg";
import alphatntFieldVisit from "@/assets/site-alphatnt-field-visit.jpg";
import inkundamahoroWork from "@/assets/site-inkundamahoro-work.jpg";
import inkundamahoroCrew from "@/assets/site-inkundamahoro-crew.jpg";
import inkundamahoroStation from "@/assets/site-inkundamahoro-station.jpg";
import crbcQuarryTeam from "@/assets/site-crbc-quarry-team.jpg";
import crbcQuarryVisit from "@/assets/site-crbc-quarry-visit.jpg";
import crbcMvPole from "@/assets/site-crbc-mv-pole.jpg";
import crbcLineStringing from "@/assets/site-crbc-line-stringing.jpg";
import crbcCrossarm from "@/assets/site-crbc-crossarm.jpg";
import rentcoConnection from "@/assets/project-rentco-transformer-connection.webp";
import rentcoCabling from "@/assets/project-rentco-transformer-cabling.webp";
import ecofleetDepotOverview from "@/assets/project-ecofleet-gahanga-depot-overview.webp";
import ecofleetElectricBus from "@/assets/project-ecofleet-gahanga-electric-bus.webp";
import ecofleetTransformerWorks from "@/assets/project-ecofleet-gahanga-transformer-works.webp";
import ecofleetChargingCanopies from "@/assets/project-ecofleet-gahanga-charging-canopies.webp";
import ecofleetPowerConnection from "@/assets/project-ecofleet-gahanga-power-connection.webp";
import ecorideNyarutaramaWorks from "@/assets/project-ecoride-nyarutarama-canopy-works.webp";
import ecorideNyarutaramaCompleted from "@/assets/project-ecoride-nyarutarama-completed-charger.webp";
import ecorideNyarutaramaVehicles from "@/assets/project-ecoride-nyarutarama-vehicles-charging.webp";
import ecorideRemeraSetup from "@/assets/project-ecoride-remera-charger-setup.webp";
import ecorideRemeraBay from "@/assets/project-ecoride-remera-charging-bay.webp";
import profileAbundioHub from "@/assets/profile-abundio-hub.jpg";
import profileAbundioGrid from "@/assets/profile-abundio-grid.jpg";
import profileAbundioCanopy from "@/assets/profile-abundio-canopy.jpg";
import abundioChargerWiring from "@/assets/project-abundio-ev-charger-wiring.webp";
import abundioSiteOverview from "@/assets/project-abundio-rugando-site-overview.webp";
import abundioCanopyInstallation from "@/assets/project-abundio-solar-canopy-installation.webp";
import abundioChargerInstallation from "@/assets/project-abundio-ev-charger-installation.webp";

/** Page anchor for a project card, so other sections can link to it. */
export const projectAnchor = (client: string) => `project-${client.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export type SiteOperation = {
  client: string;
  caption: string;
  desc: string;
  period?: string;
  photos: { src: string; alt: string; site?: string }[];
};

export const operations: SiteOperation[] = [
  {
    client: "Spiro Mega Stations",
    caption: "Powering Rwanda's Electric Mobility Future",
    desc: "Medium-voltage power connections and transformer installations supporting Spiro's EV charging network at MEREZ 2 in Gikondo, Nyamirambo, and Kinamba, helping provide reliable power for electric vehicle charging and supporting Rwanda's transition to cleaner transportation.",
    period: "July – August 2026",
    photos: [
      {
        src: spiroStation,
        alt: "SpirO Mega Station battery-swapping bay in Kigali running on power supplied by African Energy Hub Ltd",
      },
      {
        src: spiroDistribution,
        alt: "MV distribution pillars and cable terminations installed by AEH at a SpirO Mega Station",
      },
      {
        src: spiroMvLine,
        alt: "AEH technicians working on the medium-voltage line and transformer feeding a SpirO Mega Station",
      },
    ],
  },
  {
    client: "KABISA EV Charging",
    caption: "Powering KABISA's Electric Mobility Network",
    desc: "Electrical infrastructure supporting KABISA's EV charging network in Rwanda, including transformer installation at the Kacyiru station and EV charging stations at Rwandex and Kayonza, helping strengthen reliable power supply for electric vehicle charging and supporting Rwanda's transition to cleaner transportation.",
    period: "June – September 2026",
    photos: [
      {
        src: kabisaSign,
        alt: "KABISA free EV charging point in Kigali with African Energy Hub Ltd technicians on site",
      },
      {
        src: kabisaCharger,
        alt: "KABISA DC fast EV charger commissioned with power supplied by African Energy Hub Ltd",
      },
      {
        src: kabisaWiring,
        alt: "African Energy Hub Ltd technician wiring the inside of a KABISA EV charger",
      },
      {
        src: kabisaDepot,
        alt: "Row of KABISA EV chargers installed at a multi-bay charging depot in Kigali",
      },
      {
        src: kabisaCanopy,
        alt: "KABISA EV charger under a yellow canopy powered by African Energy Hub Ltd",
      },
    ],
  },
  {
    client: "Masaka – Bugesera Airport Road",
    caption: "Relocating LV & MV Lines for the Masaka–Bugesera Airport Road",
    desc: "African Energy Hub Ltd is relocating low-voltage (LV) and medium-voltage (MV) electrical infrastructure for the road from Masaka to the New Bugesera International Airport, up to Gahembe–Kindama. The project spans Kicukiro and Bugesera and is currently ongoing.",
    period: "Since August 2026",
    photos: [
      {
        src: masakaCable,
        alt: "African Energy Hub Ltd technicians terminating a medium-voltage cable during the Masaka to Bugesera airport road line relocation",
      },
      {
        src: masakaPole,
        alt: "AEH linemen in harnesses connecting MV jumper cables to a distribution transformer on a pole structure",
      },
      {
        src: masakaCrane,
        alt: "Crane lifting and erecting utility poles beside transformers on concrete plinths at a Bugesera relocation site",
      },
      {
        src: masakaHardware,
        alt: "AEH technicians checking pole-line hardware and cable coils at the Masaka – Bugesera project laydown yard",
      },
    ],
  },
  {
    client: "Le Printemps – Zindiro MV Line",
    caption: "Field Visit to the MV Overhead Line Rehabilitation in Gasabo District",
    desc: "African Energy Hub Ltd conducted a field visit to the ongoing rehabilitation of the Medium Voltage (MV) Overhead Line along the Le Printemps–Zindiro section in Gasabo District, Kigali City. The visit was attended by Mr. MANZI Philibert, Chief Executive Officer, and Mr. Jean D'Amour BAPFAKURERA, Chief Operations Officer of African Energy Hub Ltd, alongside representatives from Alpha TNT. The visit aimed to follow up on the progress of installation and commissioning works and strengthen coordination among the teams involved in delivering reliable electricity distribution infrastructure in Rwanda.",
    period: "October 2026",
    photos: [
      {
        src: alphatntFieldVisit,
        alt: "African Energy Hub Ltd and Alpha TNT teams on site during the field visit to the Le Printemps–Zindiro MV overhead line rehabilitation in Gasabo District",
      },
    ],
  },
  {
    client: "EV Charging Infrastructure – Kunkundamahoro Site",
    caption: "Supply and Installation of EV Charging Infrastructure",
    desc: "In collaboration with Eco-Chargelink Ltd, African Energy Hub Ltd completed the installation of electric vehicle (EV) charging infrastructure at the Kunkundamahoro site. The project involved the supply and installation of a 400 kVA transformer and two 120 kW EV charging stations. This initiative supports the expansion of Rwanda's EV charging network and reinforces our commitment to accelerating sustainable electric mobility across the country.",
    period: "October 2026",
    photos: [
      {
        src: inkundamahoroWork,
        alt: "African Energy Hub Ltd technician in a high-visibility vest terminating the DC charger controller and protection devices inside an open EV charger cabinet at the Kunkundamahoro site",
      },
      {
        src: inkundamahoroCrew,
        alt: "Two African Energy Hub Ltd technicians wiring open EV charging cabinets and grounding cables at the Kunkundamahoro site",
      },
      {
        src: inkundamahoroStation,
        alt: "Completed EV charging station at the Kunkundamahoro site with DC fast chargers under a canopy and electric vehicles charging",
      },
    ],
  },
  {
    client: "Bugesera CRBC Quarry Project",
    caption: "Powering Industrial Operations in Bugesera",
    desc: "Progressing the power supply connection to the Bugesera CRBC Quarry through the supply and installation of medium-voltage (MV) line, including 1,000 kVA and 630 kVA transformers and approximately 2 km of MV line. During a site visit in October, African Energy Hub CEO, Philbert Manzi, inspected the ongoing works and expressed his excitement at the team's impressive pace of execution and progress, reflecting the team's commitment to delivering reliable Energy infrastructure to support industrial operations in Bugesera, Rwanda.",
    period: "October 2026",
    photos: [
      {
        src: crbcMvPole,
        alt: "African Energy Hub Ltd technicians fitting crossarms and insulators on a new medium-voltage pole beside a transmission line at the Bugesera CRBC Quarry project",
      },
      {
        src: crbcLineStringing,
        alt: "AEH linemen in harnesses stringing medium-voltage conductors on a steel pole for the Bugesera CRBC Quarry power supply connection",
      },
      {
        src: crbcCrossarm,
        alt: "Close-up of African Energy Hub Ltd technicians working on a medium-voltage line crossarm at the Bugesera CRBC Quarry site",
      },
      {
        src: crbcQuarryTeam,
        alt: "African Energy Hub Ltd team in high-visibility vests at the Bugesera CRBC Quarry site with project vehicles",
      },
      {
        src: crbcQuarryVisit,
        alt: "African Energy Hub Ltd supervisors on site during the October inspection of the Bugesera CRBC Quarry MV line works",
      },
    ],
  },
  {
    client: "RENTCO AFRICA EV Charging Project",
    caption: "Powering Electric Mobility in Gahanga, Kigali",
    desc: "Currently ongoing, the project involves the supply, delivery, installation, and connection of two 120 kW DC EV chargers for RENTCO AFRICA (RWANDA) LIMITED in Gahanga, Kicukiro District, Kigali. African Energy Hub is also supplying a 630 kVA transformer to support the charging infrastructure. The team is progressing with the electrical connection of the EV chargers, alongside the associated power infrastructure works.",
    period: "November 2026",
    photos: [
      { src: rentcoConnection, alt: "African Energy Hub technicians connecting the 630 kVA transformer at the RENTCO AFRICA EV charging project in Gahanga" },
      { src: rentcoCabling, alt: "Transformer, cabling and control panel installed for the RENTCO AFRICA EV chargers in Gahanga" },
    ],
  },
  {
    client: "EcoFleet EV Charging Station – Gahanga",
    caption: "",
    desc: "African Energy Hub is undertaking the installation of a 120 kW DC EV charging station for EcoFleet at Gahanga Station. The project also includes the supply of 630 kVA and 400 kVA transformers to support the charging station and future capacity expansion.",
    period: "November 2026",
    photos: [
      { src: ecofleetPowerConnection, alt: "Medium-voltage poles, transformer and EV charger beside an EcoFleet electric van at Gahanga Station" },
      { src: ecofleetDepotOverview, alt: "EcoFleet Gahanga electrical bus charging depot with EV chargers, transformers and marked parking bays" },
      { src: ecofleetElectricBus, alt: "Blue EcoFleet electric bus beside the charging canopy and transformer equipment at Gahanga Station" },
      { src: ecofleetTransformerWorks, alt: "African Energy Hub technician working beside transformers and electrical control cabinets at EcoFleet Gahanga Station" },
      { src: ecofleetChargingCanopies, alt: "EcoFleet EV charging canopies, transformers and charging equipment at Gahanga Station" },
    ],
  },
  {
    client: "EcoRides Kigali Ltd EV Charging Projects",
    caption: "Expanding EV Charging Across Kigali",
    desc: "AEH is undertaking the installation and connection of EV charging infrastructure for ECORIDE RWANDA at two locations in Kigali: MTN Headquarters (Nyarutarama), and MTN Remera. The project involves installing and connecting two 120 kW DC EV chargers, with one charger at each location.",
    period: "December 2026",
    photos: [
      { src: ecorideNyarutaramaWorks, site: "MTN Nyarutarama", alt: "MTN charging station canopy and covered EV charger during installation at MTN Headquarters, Nyarutarama" },
      { src: ecorideNyarutaramaCompleted, site: "MTN Nyarutarama", alt: "Completed 120 kW DC EV charger under the MTN charging station canopy at MTN Headquarters, Nyarutarama" },
      { src: ecorideNyarutaramaVehicles, site: "MTN Nyarutarama", alt: "Two yellow MTN electric vehicles parked at the finished EcoRides charging station in Nyarutarama" },
      { src: ecorideRemeraSetup, site: "MTN Remera", alt: "120 kW DC EV charger being positioned on its plinth at MTN Remera" },
      { src: ecorideRemeraBay, site: "MTN Remera", alt: "EV charger and newly marked charging bay with an electric pickup charging at MTN Remera" },
    ],
  },
  {
    client: "Abundio Energy Africa EV Charging Hub Project",
    caption: "Rugando, Kicukiro – Kigali",
    desc: "Our team is developing the electrical infrastructure for the Abundio Energy Hub in Rugando, Kigali. The project integrates a 0.5 MW solar energy system with the national grid to support a high-capacity EV charging facility featuring 13 DC charging units with a combined capacity of 1,320 kW. The charging infrastructure comprises seven 120 kW DC fast chargers, one 240 kW split charger with three dual dispensers, two 60 kW medium chargers, and three 40 kW medium chargers. The hub will also feature high-capacity charging capabilities of up to 480 kW. Ongoing works include the installation of 15 kV compact substations, approximately 120 metres of medium-voltage line, transformers of 630 kVA and 400 kVA, and associated distribution equipment. Our team is currently on site carrying out electrical connections for the EV charging equipment as construction progresses, contributing to the expansion of Rwanda's electric mobility infrastructure.",
    period: "December 2026",
    photos: [
      { src: profileAbundioHub, alt: "Electrical works beneath the solar canopy at the Abundio Energy Africa EV Charging Hub" },
      { src: profileAbundioGrid, alt: "Medium-voltage power infrastructure at the Abundio Energy Africa hub in Rugando" },
      { src: profileAbundioCanopy, alt: "Solar canopy construction at the Abundio Energy Africa EV Charging Hub" },
      { src: abundioChargerWiring, alt: "African Energy Hub technicians connecting EV chargers beneath the solar canopy at the Abundio Energy Africa hub" },
      { src: abundioSiteOverview, alt: "Wide view of the Abundio Energy Africa EV charging hub and solar canopies in Rugando" },
      { src: abundioCanopyInstallation, alt: "EV chargers and electrical equipment being installed beneath the solar canopies at the Abundio hub" },
      { src: abundioChargerInstallation, alt: "Solar canopies, EV chargers and installation materials at the Abundio Energy Africa charging hub" },
    ],
  },
];

const Details = ({ op }: { op: SiteOperation }) => (
  <div className="p-5 md:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground">
        {op.client}
      </h3>
      {op.period && (
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-warm px-3 py-1 text-xs font-semibold text-primary-foreground">
          <CalendarDays className="h-3.5 w-3.5" />
          {op.period}
        </span>
      )}
    </div>
    <p className="text-gradient-primary font-display font-semibold mt-1 md:text-lg">
      {op.caption}
    </p>
    <p className="text-muted-foreground leading-relaxed mt-4 text-sm md:text-base max-w-3xl whitespace-pre-line">
      {op.desc}
    </p>
  </div>
);

const PhotoShow = ({ op }: { op: SiteOperation }) => {
  const total = op.photos.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (dir: number) => setIndex((p) => (p + dir + total) % total);
  const sites = Array.from(
    new Set(op.photos.map((p) => p.site).filter((s): s is string => Boolean(s))),
  );
  const currentSite = op.photos[index]?.site;

  useEffect(() => {
    if (total < 2 || paused) return;
    const timer = setInterval(() => setIndex((p) => (p + 1) % total), 4500);
    return () => clearInterval(timer);
  }, [total, paused, index]);

  return (
    <div
      className="relative h-[300px] overflow-hidden bg-muted/40 sm:h-auto sm:min-h-[300px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="absolute inset-0 flex cursor-grab active:cursor-grabbing"
        animate={{ x: `-${index * 100}%` }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        drag={total > 1 ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.06}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) go(1);
          else if (info.offset.x > 60) go(-1);
        }}
      >
        {op.photos.map((p) => (
          <div key={p.src} className="relative h-full w-full shrink-0 overflow-hidden">
            <img
              src={p.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              draggable={false}
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
            />
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              draggable={false}
              className="relative h-full w-full object-contain object-center"
            />
          </div>
        ))}
      </motion.div>

      {total > 1 && (
        <>
          {sites.length > 1 && (
            <div
              role="group"
              aria-label="Jump to site photos"
              className="absolute left-3 top-3 flex flex-wrap gap-1.5 pr-16"
            >
              {sites.map((site) => (
                <button
                  key={site}
                  type="button"
                  aria-pressed={currentSite === site}
                  onClick={() => setIndex(op.photos.findIndex((p) => p.site === site))}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm transition-colors ${
                    currentSite === site
                      ? "bg-primary text-primary-foreground"
                      : "bg-energy-dark/60 text-primary-foreground hover:bg-energy-dark/85"
                  }`}
                >
                  {site}
                </button>
              ))}
            </div>
          )}
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-energy-dark/60 px-2 py-0.5 text-[11px] font-semibold text-primary-foreground backdrop-blur-sm">
            {index + 1} / {total}
          </span>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-energy-dark/60 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-energy-dark/85"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-energy-dark/60 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-energy-dark/85"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {op.photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Show photo ${i + 1} of ${total}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-5 bg-primary"
                    : "w-1.5 bg-primary-foreground/70 hover:bg-primary-foreground"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const SiteOperationsSection = () => (
  <section id="operations" className="py-24 scroll-mt-24">
    <div className="container">
      <div className="text-center mb-14">
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">
          Recent Work
        </span>
        <h2 className="text-3xl md:text-5xl font-display font-bold mt-3 text-foreground">
          Project Updates
        </h2>
      </div>

      <div className="space-y-10 max-w-6xl mx-auto">
        {operations.map((op, idx) => (
          <motion.article
            key={op.client}
            id={projectAnchor(op.client)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: idx * 0.08 }}
            className="scroll-mt-28 overflow-hidden rounded-2xl border border-border bg-card shadow-card hover:shadow-elevated transition-shadow duration-300 sm:grid sm:grid-cols-[minmax(0,360px)_1fr] sm:items-stretch"
          >
            <PhotoShow op={op} />
            <Details op={op} />
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default SiteOperationsSection;
