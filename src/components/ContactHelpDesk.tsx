import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from "lucide-react";

const ContactHelpDesk = () => {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <aside className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6" aria-label="Contact help desk">
      <AnimatePresence>
        {open && (
          <motion.div id="contact-help-panel" initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="w-[min(340px,calc(100vw-32px))] border border-border bg-background p-6 text-foreground shadow-elevated">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-xs uppercase tracking-[.2em] text-muted-foreground">Help desk</p><h2 className="mt-2 font-display text-2xl font-light">How can we help?</h2></div>
              <button type="button" aria-label="Close help desk" onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full border border-border"><X className="h-4 w-4" /></button>
            </div>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">Talk to our team about electrical supply, installation or maintenance.</p>
            <a href="#contact" onClick={() => setOpen(false)} className="mt-6 flex items-center justify-between border-y border-border py-4 text-sm">Contact our team <ArrowUpRight className="h-4 w-4" /></a>
            <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
              <a href="tel:+250788608320" className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5"><Phone className="h-3.5 w-3.5" />Call</a>
              <a href="mailto:africanenergyhub@gmail.com" className="flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5"><Mail className="h-3.5 w-3.5" />Email</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" className="grid h-12 w-12 place-items-center rounded-full bg-foreground text-background shadow-elevated" aria-label={open ? "Hide help desk" : "Open help desk"} aria-expanded={open} aria-controls="contact-help-panel" onClick={() => setOpen(!open)}><MessageCircle className="h-5 w-5" /></button>
    </aside>
  );
};

export default ContactHelpDesk;
