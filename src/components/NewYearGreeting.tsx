import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { NEW_YEAR, getToday, isInYearlyWindow } from "@/lib/celebrations";

/** Small dismissible New Year card. Appears only inside the NEW_YEAR dates, and once per visitor each year. */
const NewYearGreeting = () => {
  const [visible, setVisible] = useState(false);
  const year = getToday().getFullYear();
  const storageKey = `aeh-new-year-${year}-dismissed`;

  useEffect(() => {
    if (!isInYearlyWindow(NEW_YEAR)) return;
    try { if (localStorage.getItem(storageKey)) return; } catch { /* storage blocked: still greet */ }
    const timer = window.setTimeout(() => setVisible(true), 2500);
    return () => window.clearTimeout(timer);
  }, [storageKey]);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try { localStorage.setItem(storageKey, "true"); } catch { /* ignore */ }
  };

  return (
    <aside aria-label={`Happy New Year ${year}`} className="new-year-card fixed bottom-6 left-4 z-40 w-[min(22rem,calc(100%-6.5rem))] overflow-hidden rounded-2xl border border-border bg-card/95 p-5 shadow-elevated backdrop-blur-xl sm:left-6">
      <button type="button" onClick={dismiss} aria-label="Close New Year greeting" className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
        <X className="h-4 w-4" />
      </button>
      <p className="text-xs font-medium uppercase tracking-[.2em] text-[hsl(var(--glow-spark))]">Happy New Year</p>
      <p className="mt-2 pr-8 font-display text-3xl font-light tracking-tight text-foreground">{year}</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">Thank you to our clients, partners and team. Here's to another year of powering Rwanda.</p>
    </aside>
  );
};

export default NewYearGreeting;
