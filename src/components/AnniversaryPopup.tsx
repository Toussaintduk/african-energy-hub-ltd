import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import anniversaryTeam from "@/assets/anniversary-team-1.jpg.jpeg";
import anniversaryCake from "@/assets/anniversary-cake.jpg.jpeg";
import { ANNIVERSARY, OPEN_NEWS_EVENT, isInFixedWindow } from "@/lib/celebrations";
import { useCountUp } from "@/hooks/use-count-up";

// Remembered on the visitor's device, so the popup opens by itself only on their first visit.
const SEEN_KEY = "aeh-first-anniversary-news-seen-v3";

// Figures from the African Energy Hub 2026 company profile.
const stats = [
  { value: 67, label: "projects delivered" },
  { value: 23, label: "EV charging projects" },
  { value: 13, label: "districts reached" },
  { value: 11, label: "fast chargers installed in late 2026" },
];

const Stat = ({ value, label, run }: { value: number; label: string; run: boolean }) => {
  const count = useCountUp(value, run);
  return (
    <div className="border-t border-border pt-3">
      <p className="font-display text-3xl font-light tabular-nums text-foreground">{count}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{label}</p>
    </div>
  );
};

const readSeen = () => {
  try { return localStorage.getItem(SEEN_KEY) === "true"; } catch { return true; }
};
const markSeen = () => {
  try { localStorage.setItem(SEEN_KEY, "true"); } catch { /* storage blocked: popup may show again */ }
};

const AnniversaryPopup = () => {
  const [open, setOpen] = useState(false);
  const [active] = useState(() => isInFixedWindow(ANNIVERSARY));

  useEffect(() => {
    if (!active) return;
    const openNews = () => setOpen(true);
    window.addEventListener(OPEN_NEWS_EVENT, openNews);
    const timer = readSeen() ? undefined : window.setTimeout(openNews, 900);
    return () => {
      window.removeEventListener(OPEN_NEWS_EVENT, openNews);
      window.clearTimeout(timer);
    };
  }, [active]);

  if (!active) return null;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) markSeen();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="anniversary-popup max-h-[92vh] w-[calc(100%-24px)] max-w-5xl gap-0 overflow-y-auto border-white/10 bg-card p-0 shadow-2xl sm:rounded-2xl">
        <div className="grid md:grid-cols-[1.18fr_.82fr]">
          <div className="anniversary-photo-stage relative min-h-[300px] overflow-hidden md:min-h-[560px]">
            <img
              src={anniversaryTeam}
              alt="African Energy Hub team celebrating the company's first anniversary together"
              className="anniversary-team-photo absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-black/20" />
            <figure className="anniversary-cake-photo absolute bottom-5 right-5 z-[2] h-28 w-28 overflow-hidden rounded-full border-[5px] border-white bg-white shadow-2xl sm:h-36 sm:w-36 md:bottom-7 md:right-7 md:h-40 md:w-40">
              <img
                src={anniversaryCake}
                alt="African Energy Hub first anniversary cake"
                className="h-full w-full object-cover"
              />
            </figure>
            <div className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-black/35 px-4 py-2 text-xs font-medium uppercase tracking-[.18em] text-white backdrop-blur-md">
              One team · One vision
            </div>
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden p-7 sm:p-10 md:p-12">
            <div className="anniversary-glow" aria-hidden="true" />
            <div className="relative">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[.18em] text-red-300">
                <Sparkles className="h-3.5 w-3.5" />
                Milestone news
              </div>
              <p className="mb-3 text-sm font-medium uppercase tracking-[.22em] text-muted-foreground">African Energy Hub</p>
              <DialogTitle className="font-display text-4xl font-light leading-[.98] tracking-[-.045em] text-foreground sm:text-5xl">
                Celebrating one year of growth
              </DialogTitle>
              <DialogDescription className="mt-6 text-base leading-7 text-muted-foreground">
                One year of powering progress, building trusted partnerships and growing together. We celebrate the people, clients and partners who have made this journey possible.
              </DialogDescription>
              <p className="mt-5 text-sm leading-6 text-foreground/85">
                Thank you for believing in our vision for reliable, sustainable energy infrastructure across Rwanda and beyond.
              </p>

              <p className="mt-8 text-xs font-medium uppercase tracking-[.2em] text-muted-foreground">Our work in numbers</p>
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4">
                {stats.map(stat => <Stat key={stat.label} {...stat} run={open} />)}
              </div>

              <DialogClose asChild>
                <a
                  href="#about"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Explore our journey <ArrowRight className="h-4 w-4" />
                </a>
              </DialogClose>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AnniversaryPopup;
