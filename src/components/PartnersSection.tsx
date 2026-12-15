import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import rura from "@/assets/partner-rura.png";
import ier from "@/assets/partner-ier.png";
import regEucl from "@/assets/partner-reg-eucl.png";
import kabisa from "@/assets/partner-kabisa.webp";
import ritco from "@/assets/partner-ritco.png";
import solidAfrica from "@/assets/partner-solid-africa.png";
import volkswagen from "@/assets/partner-volkswagen.png";
import gorillaFeeds from "@/assets/partner-gorilla-feeds.png";
import vplus from "@/assets/partner-vplus.png";
import avocadoOil from "@/assets/partner-avocado-oil.png";
import spiro from "@/assets/partner-spiro.png";
import sinohydro from "@/assets/partner-sinohydro.png";
import rdb from "@/assets/rdb-logo.webp";
import abundio from "@/assets/partner-abundio.png";
import ecofleet from "@/assets/partner-ecofleet.png";
import ecorides from "@/assets/partner-ecorides.png";
import rentco from "@/assets/partner-rentco.png";

const certifications = [
  { src: rura, alt: "Rwanda Utilities Regulatory Authority (RURA)" },
  { src: ier, alt: "Institute of Engineering Rwanda (IER)" },
  { src: rdb, alt: "Rwanda Development Board (RDB)" },
];

const clients = [
  { src: regEucl, alt: "REG / EUCL" },
  { src: kabisa, alt: "Kabisa" },
  { src: ritco, alt: "Ritco" },
  { src: solidAfrica, alt: "Solid Africa" },
  { src: volkswagen, alt: "Volkswagen Rwanda" },
  { src: gorillaFeeds, alt: "Gorilla Feed" },
  { src: vplus, alt: "V Plus Packaging Industries" },
  { src: avocadoOil, alt: "Avocado Oil Industries" },
  { src: spiro, alt: "Spiro" },
  { src: sinohydro, alt: "Sinohydro" },
  { src: ecofleet, alt: "EcoFleet Solutions" },
  { src: ecorides, alt: "EcoRides Kigali" },
  { src: rentco, alt: "RentCo Africa" },
  { src: abundio, alt: "Abundio Energy Africa" },
];

const PartnersSection = () => {
  const [offset, setOffset] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => setOffset(value => (value + 1) % clients.length), 4200);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const orderedClients = useMemo(() => [...clients.slice(offset), ...clients.slice(0, offset)], [offset]);

  return (
    <section id="partners" className="border-y border-border bg-muted/30 py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Credentials & Clients</span>
          <h2 className="mt-3 mb-4 font-display text-3xl font-bold md:text-4xl">Certified & Trusted</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">Officially licensed and proudly serving Rwanda's most established organizations.</p>
        </div>

        <div className="mb-16">
          <h3 className="mb-6 text-center font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Our Certifications</h3>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {certifications.map(item => (
              <div key={item.alt} className="flex h-28 w-44 items-center justify-center border border-border bg-white p-4 md:h-32 md:w-52">
                <img src={item.src} alt={item.alt} loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-8 font-display text-2xl font-light md:text-4xl">Trusted by Leading Organizations</h3>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" aria-live="off">
            {orderedClients.map(item => (
              <motion.div key={item.alt} layout transition={{ type: "spring", stiffness: 170, damping: 24 }} className="flex h-28 items-center justify-center border border-border bg-white p-4 sm:h-32 md:h-36">
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className="max-h-20 max-w-full object-contain" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
