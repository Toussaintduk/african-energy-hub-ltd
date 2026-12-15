import siteImage from "@/assets/about-company.jpeg";
import { ArrowDown } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="border-b border-border py-24 md:py-32">
    <div className="container">
      <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="overflow-hidden bg-muted"><img src={siteImage} alt="African Energy Hub team during a company project visit" loading="lazy" className="aspect-[4/5] h-full w-full object-cover" /></div>
        <div>
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-[clamp(4rem,9vw,8.5rem)] font-light leading-none tracking-[-0.065em]">About Us</h2>
            <span className="mt-3 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-muted-foreground/50"><ArrowDown className="h-4 w-4" /></span>
          </div>
          <p className="mt-14 text-2xl font-light uppercase leading-tight text-muted-foreground md:text-4xl">Reliable energy solutions built in Rwanda.</p>
          <div className="mt-10 grid gap-8 text-sm leading-7 text-foreground/90 md:grid-cols-2">
            <p>African Energy Hub Ltd is a Rwandan-registered company under the Rwanda Development Board, specializing in the supply, installation and maintenance of electrical infrastructure across Low Voltage to High Voltage systems and EV charger installation.</p>
            <p>Our RURA Category C certification and IER-registered professionals support safe, compliant project delivery for public institutions, private organizations and individuals across Rwanda.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-7 text-sm">
            <div><span className="block text-muted-foreground">Mission</span><strong className="mt-2 block font-medium">Safety, efficiency and reliability.</strong></div>
            <div><span className="block text-muted-foreground">Vision</span><strong className="mt-2 block font-medium">Leading energy infrastructure in East Africa.</strong></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
