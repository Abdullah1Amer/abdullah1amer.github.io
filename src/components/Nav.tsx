import { motion, useScroll, useSpring } from "framer-motion";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "../lib/ui";

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "case-studies", label: "Case Studies" },
  { id: "labs", label: "Labs" },
  { id: "dashboard", label: "Dashboard" },
  { id: "contact", label: "Contact" },
];

export function Nav({ onPalette }: { onPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="glass fixed inset-x-0 top-0 z-40 border-x-0 border-t-0">
      <motion.div aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-accent to-cyan" style={{ scaleX: progress }} />
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-page items-center gap-4 px-5">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
          <img src="/favicon.svg" alt="" width={24} height={24} />
          <span>Abdullah Amer</span>
        </a>
        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-sm transition-colors ${active === n.id ? "text-fg bg-raised" : "text-muted hover:text-fg"}`}>{n.label}</a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <button onClick={onPalette} className="btn-ghost hidden !px-2.5 !py-1.5 sm:inline-flex" aria-label="Open command palette">
            <Command size={14} /><span className="kbd">Ctrl K</span>
          </button>
          <button onClick={toggle} className="rounded-lg p-2 text-muted hover:bg-raised hover:text-fg" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen((o) => !o)} className="rounded-lg p-2 text-muted hover:bg-raised lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-nav" className="border-t border-line px-5 py-3 lg:hidden">
          {NAV.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-2.5 text-muted hover:bg-raised hover:text-fg">{n.label}</a></li>
          ))}
          <li><button onClick={() => { setOpen(false); onPalette(); }} className="mt-1 w-full rounded-lg px-2 py-2.5 text-left text-muted hover:bg-raised">Search everything…</button></li>
        </ul>
      )}
    </header>
  );
}
