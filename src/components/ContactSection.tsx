import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import contactImage from "@/assets/site-kabisa-team.jpg";

const ContactSection = () => (
  <section id="contact" className="py-24 md:py-32">
    <div className="container">
      <h2 className="font-display text-[clamp(4.5rem,12vw,11rem)] font-light leading-none tracking-[-.075em]">Get in Touch</h2>
      <div className="mt-14 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div className="space-y-8">
          <p className="max-w-sm text-2xl font-light uppercase leading-tight text-muted-foreground">Let's connect and discuss your next energy project.</p>
          <div className="space-y-5 border-t border-border pt-7 text-sm">
            <a href="tel:+250788608320" className="flex items-center gap-4 hover:text-muted-foreground"><Phone className="h-4 w-4" />+250 788 608 320</a>
            <a href="mailto:africanenergyhub@gmail.com" className="flex items-center gap-4 break-all hover:text-muted-foreground"><Mail className="h-4 w-4" />africanenergyhub@gmail.com</a>
            <a href="https://www.linkedin.com/in/african-energy-hub-ltd-5a3a48404" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-muted-foreground"><Linkedin className="h-4 w-4" />African Energy Hub Ltd on LinkedIn</a>
            <p className="flex items-start gap-4"><MapPin className="mt-1 h-4 w-4 shrink-0" />Muhima Sector, Nyarugenge District, Kigali, Rwanda</p>
          </div>
          <a href="mailto:africanenergyhub@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm text-background">Start a conversation <ArrowUpRight className="h-4 w-4" /></a>
        </div>
        <img src={contactImage} alt="African Energy Hub field team" loading="lazy" className="aspect-[16/9] w-full bg-muted object-cover" />
      </div>
    </div>
  </section>
);

export default ContactSection;
