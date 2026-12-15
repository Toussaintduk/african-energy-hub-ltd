import { Mail, Phone } from "lucide-react";
import teamManzi from "@/assets/team-manzi-cutout.webp";
import teamMizero from "@/assets/team-mizero-cutout.webp";
import teamDamour from "@/assets/team-damour-cutout.webp";
import teamBimenyimana from "@/assets/team-bimenyimana-cutout.webp";
import teamDukundimana from "@/assets/team-dukundimana-cutout.webp";

// `frame` places each photo in its 5:6 card so that head size and eye line match across the team.
// The source photos are cropped differently: re-tune these values when replacing a photo.
const team = [
  { name: "MANZI Philibert", role: "Chief Executive Officer", bio: "Visionary leader driving African Energy Hub's growth and strategic partnerships across Rwanda's energy sector.", email: "manzi.philbert@gmail.com", phone: "+250 788 644 271", image: teamManzi, frame: { width: "100%", left: "0%", top: "15%" } },
  { name: "Jean D'Amour BAPFAKURERA", role: "Chief Operations Officer", bio: "Oversees day-to-day operations and drives operational excellence across all business functions.", email: "damour015@gmail.com", phone: "+250 788 795 516", image: teamDamour, frame: { width: "120%", left: "-13.7%", top: "10.8%" } },
  { name: "MIZERO Theophile", role: "Managing Director", bio: "Leads company operations and strategic direction, ensuring excellence in every project we deliver.", email: "Mizerotheophile@gmail.com", phone: "+250 788 608 320", image: teamMizero, frame: { width: "117%", left: "-17%", top: "15.3%" } },
  { name: "Jean De Dieu BIMENYIMANA", role: "Electrical Site Supervisor", bio: "Supervises on-site electrical installations, ensuring safety, quality and timely project delivery.", email: "bimenyimanajeandedieu070@gmail.com", phone: "+250 788 936 847", image: teamBimenyimana, frame: { width: "100%", left: "0%", top: "3.4%" } },
  { name: "DUKUNDIMANA Toussaint", role: "Project Control Engineer", bio: "Plans, monitors and controls project schedules, costs and quality for on-time, on-budget delivery.", email: "dukundesaint@gmail.com", phone: "+250 790 466 267", image: teamDukundimana, frame: { width: "110%", left: "-6.7%", top: "7.3%" } },
];

const TeamSection = () => (
  <section id="team" className="border-b border-border py-24 md:py-32">
    <div className="container">
      <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[.25em] text-muted-foreground">Our people</p>
          <h2 className="mt-4 font-display text-[clamp(4.5rem,10vw,9rem)] font-light leading-none tracking-[-.07em]">Our Team</h2>
        </div>
        <p className="max-w-lg text-sm leading-7 text-muted-foreground lg:justify-self-end">Experienced professionals combining engineering leadership, disciplined operations and on-site expertise.</p>
      </div>

      <div className="grid gap-x-6 gap-y-14 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-5 xl:gap-x-5">
        {team.map((member, index) => (
          <article key={member.name} className={`group sm:col-span-2 xl:col-span-1 xl:col-start-auto ${index === 3 ? "md:col-start-2" : ""} ${index === 4 ? "sm:col-start-2 md:col-start-auto" : ""}`}>
            <div className="relative aspect-[5/6] overflow-hidden rounded-xl border border-border bg-gradient-to-b from-muted/40 to-muted">
              <img src={member.image} alt={member.name} loading="lazy" style={member.frame} className="absolute h-auto max-w-none origin-bottom transition-transform duration-700 group-hover:scale-[1.025]" />
            </div>
            <div className="mt-5">
              <p className="text-sm tracking-[.12em] text-muted-foreground">0{index + 1}</p>
              <h3 className="mt-2 font-display text-xl font-light leading-tight text-foreground xl:min-h-[2.5em]">{member.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{member.role}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{member.bio}</p>
              <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
                <a href={`mailto:${member.email}`} className="flex items-center gap-2 break-all text-muted-foreground transition-colors hover:text-foreground"><Mail className="h-3.5 w-3.5 shrink-0" />{member.email}</a>
                <a href={`tel:${member.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"><Phone className="h-3.5 w-3.5 shrink-0" />{member.phone}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
