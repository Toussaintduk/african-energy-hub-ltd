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
import rdb from "@/assets/credential-rdb.png.asset.json";
import ecofleet from "@/assets/partner-ecofleet.png.asset.json";
import ecorides from "@/assets/partner-ecorides-kigali.png.asset.json";

const certifications = [
  { src: rura, alt: "Rwanda Utilities Regulatory Authority (RURA)" },
  { src: ier, alt: "Institute of Engineering Rwanda (IER)" },
  { src: rdb.url, alt: "Rwanda Development Board (RDB)" },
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
  { src: spiro, alt: "SpirO" },
  { src: sinohydro, alt: "Sinohydro" },
  { src: ecofleet.url, alt: "EcoFleet Solutions" },
  { src: ecorides.url, alt: "EcoRides Kigali" },
];

const ClientLogo = ({ src, alt }: { src: string; alt: string }) => (
  <div className="flex h-24 w-48 shrink-0 items-center justify-center rounded-lg border border-border bg-brand-surface p-4 shadow-card transition-shadow hover:shadow-elevated">
    <img src={src} alt={alt} loading="eager" decoding="async" className="max-h-14 max-w-full w-auto object-contain" />
  </div>
);

const PartnersSection = () => (
  <section id="partners" className="py-24 bg-muted/30 border-y border-border">
    <div className="container">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">Credentials & Clients</span>
        <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-4">Certified & Trusted</h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Officially licensed and proudly serving Rwanda's most established organizations.
        </p>
      </div>

      <div className="mb-14">
        <h3 className="text-center font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-6">Our Certifications</h3>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {certifications.map((c) => (
            <div key={c.alt} className="flex items-center justify-center bg-brand-surface rounded-lg p-4 h-28 md:h-32 w-44 md:w-52 shadow-card border border-border hover:shadow-elevated transition-shadow">
              <img src={c.src} alt={c.alt} loading="lazy" className="max-h-full max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-center font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-6">Trusted by Leading Organizations</h3>
        <div className="marquee-viewport marquee-mask relative overflow-hidden">
          <div className="marquee-track flex w-max animate-marquee py-2">
            <div className="flex">
              {clients.map((c) => (
                <div key={c.alt} className="px-3">
                  <ClientLogo src={c.src} alt={c.alt} />
                </div>
              ))}
            </div>
            <div className="flex" aria-hidden="true">
              {clients.map((c) => (
                <div key={`dup-${c.alt}`} className="px-3">
                  <ClientLogo src={c.src} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default PartnersSection;
