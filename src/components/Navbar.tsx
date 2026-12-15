import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "@/assets/aeh-logo.jpeg";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#operations" },
  { label: "Team", href: "#team" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3 text-sm font-semibold tracking-tight text-foreground">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white">
            <img src={logo} alt="African Energy Hub Ltd" width={40} height={40} className="h-full w-full object-contain" />
          </span>
          <span>African Energy Hub</span>
        </a>
        <div className="hidden items-center gap-10 lg:flex">
          {links.map(link => <a key={link.label} href={link.href} className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">{link.label}</a>)}
        </div>
        <a href="#contact" className="hidden rounded-full bg-foreground px-6 py-2.5 text-xs font-medium text-background transition-opacity hover:opacity-80 lg:inline-flex">Contact</a>
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground lg:hidden"><Menu className="h-5 w-5" /></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="fixed inset-0 z-50 min-h-screen bg-background px-8 py-6 lg:hidden">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">African Energy Hub</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full border border-border"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-24 flex flex-col gap-7">
              {links.map((link, index) => (
                <motion.a key={link.label} href={link.href} onClick={() => setOpen(false)} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .06 }} className="border-b border-border pb-5 font-display text-4xl font-light tracking-tight">{link.label}</motion.a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="mt-4 inline-flex w-fit rounded-full bg-foreground px-7 py-3 text-sm text-background">Contact us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
