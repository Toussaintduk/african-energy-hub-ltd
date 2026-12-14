import { Phone, Mail, MapPin, Linkedin } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-14 md:py-16 bg-muted/50">
    <div className="container">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="text-2xl md:text-3xl font-display font-bold mt-2">Contact Us</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Phone, label: "Phone", value: "+250 788 608 320", href: "tel:+250788608320" },
            { icon: Mail, label: "Email", value: "africanenergyhub@gmail.com", href: "mailto:africanenergyhub@gmail.com" },
            { icon: MapPin, label: "Address", value: "Muhima Sector, Nyarugenge District, Kigali, Rwanda", href: "#" },
            { icon: Linkedin, label: "LinkedIn", value: "African Energy Hub Ltd", href: "https://www.linkedin.com/in/african-energy-hub-ltd-5a3a48404" },
          ].map(c => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="bg-card rounded-lg p-4 shadow-card border border-border text-center hover:shadow-elevated transition-shadow block"
            >
              <div className="w-10 h-10 mx-auto bg-gradient-primary rounded-lg flex items-center justify-center mb-3">
                <c.icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-sm mb-1">{c.label}</h3>
              <p className="text-muted-foreground text-sm break-words">{c.value}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
