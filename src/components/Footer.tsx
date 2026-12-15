import logo from "@/assets/aeh-logo.jpeg";
import { Linkedin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10">
    <div className="container flex flex-col gap-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
      <a href="#home" className="flex items-center gap-3 text-foreground"><span className="grid h-8 w-8 place-items-center rounded-full bg-white"><img src={logo} alt="African Energy Hub Ltd" className="h-6 w-6 object-contain" /></span><strong className="font-medium">African Energy Hub Ltd</strong></a>
      <p>© {new Date().getFullYear()} African Energy Hub Ltd. All rights reserved.</p>
      <a href="https://www.linkedin.com/in/african-energy-hub-ltd-5a3a48404" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-muted-foreground"><Linkedin className="h-4 w-4" />LinkedIn</a>
    </div>
  </footer>
);

export default Footer;
