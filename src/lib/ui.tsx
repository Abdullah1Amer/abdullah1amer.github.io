import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Status } from "./types";

export function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-page px-5 py-20 sm:py-24">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} className="h2">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}

const statusTone: Record<Status, string> = {
  Production: "text-ok border-ok/40 bg-ok/10",
  Complete: "text-ok border-ok/40 bg-ok/10",
  Active: "text-cyan border-cyan/40 bg-cyan/10",
  "In development": "text-accent border-accent/40 bg-accent/10",
  Planning: "text-warn border-warn/40 bg-warn/10",
  Archived: "text-muted border-line bg-raised",
};

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusTone[status]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />{status}</span>;
}

export function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch { /* storage may be unavailable */ }
  }, [theme]);
  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return { theme, toggle };
}

export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = useCallback(async (text: string, key = text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1600);
    } catch { /* clipboard blocked; the value is still visible on screen */ }
  }, []);
  return { copied, copy };
}

/** Hash routing for case studies: #/case/<slug> */
export function useHashRoute() {
  const read = () => (window.location.hash.startsWith("#/case/") ? decodeURIComponent(window.location.hash.slice(7)) : null);
  const [slug, setSlug] = useState<string | null>(read);
  useEffect(() => {
    const on = () => setSlug(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return slug;
}
export const openCase = (slug: string) => { window.location.hash = `/case/${slug}`; };
export const closeCase = () => { history.pushState("", document.title, window.location.pathname + window.location.search); window.dispatchEvent(new HashChangeEvent("hashchange")); };
