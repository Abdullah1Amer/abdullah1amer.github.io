import { AnimatePresence, motion } from "framer-motion";
import { CornerDownLeft, FileText, Hash, Moon, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "../lib/types";
import { openCase } from "../lib/ui";
import { NAV } from "./Nav";

type Item = { id: string; label: string; hint: string; icon: typeof Hash; run: () => void };

export function CommandPalette({ open, setOpen, projects }: { open: boolean; setOpen: (o: boolean) => void; projects: Project[] }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(!open); }
      else if (e.key === "/" && !open && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement)) { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => { if (open) { setQ(""); setIdx(0); setTimeout(() => input.current?.focus(), 10); } }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView();
    const all: Item[] = [
      ...NAV.map((n) => ({ id: `nav-${n.id}`, label: n.label, hint: "Section", icon: Hash, run: go(n.id) })),
      { id: "nav-recruiters", label: "30-second overview", hint: "Section", icon: Hash, run: go("recruiters") },
      { id: "nav-certs", label: "Education & certifications", hint: "Section", icon: Hash, run: go("certifications") },
      ...projects.filter((p) => p.caseStudy).map((p) => ({ id: p.slug, label: p.title, hint: "Case study", icon: FileText, run: () => openCase(p.slug) })),
      { id: "theme", label: "Toggle light / dark mode", hint: "Action", icon: Moon, run: () => document.querySelector<HTMLButtonElement>('button[aria-label^="Switch to"]')?.click() },
    ];
    const n = q.trim().toLowerCase();
    return n ? all.filter((i) => `${i.label} ${i.hint}`.toLowerCase().includes(n)) : all;
  }, [q, projects]);

  const run = (i?: Item) => { if (!i) return; setOpen(false); setTimeout(i.run, 30); };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-start justify-center bg-bg/70 p-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div role="dialog" aria-modal="true" aria-label="Command palette" onClick={(e) => e.stopPropagation()} initial={{ y: -8, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: -8, scale: 0.98 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, items.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
              if (e.key === "Enter") run(items[idx]);
            }}>
            <div className="flex items-center gap-2 border-b border-line px-4">
              <Search size={16} className="text-muted" />
              <input ref={input} value={q} onChange={(e) => { setQ(e.target.value); setIdx(0); }} placeholder="Jump to a section or case study…" aria-label="Search" aria-controls="palette-list" aria-activedescendant={items[idx] ? `pal-${items[idx].id}` : undefined}
                className="no-ring h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
              <span className="kbd">Esc</span>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
              {items.length === 0 && <li className="p-4 text-center text-sm text-muted">No results</li>}
              {items.map((i, n) => (
                <li key={i.id} id={`pal-${i.id}`} role="option" aria-selected={n === idx}>
                  <button onMouseEnter={() => setIdx(n)} onClick={() => run(i)} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${n === idx ? "bg-raised text-fg" : "text-muted"}`}>
                    <i.icon size={15} /><span className="flex-1 truncate">{i.label}</span><span className="text-xs">{i.hint}</span>
                    {n === idx && <CornerDownLeft size={13} />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
