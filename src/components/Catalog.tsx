import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ChevronRight, ExternalLink, LayoutGrid, List, Lock, RotateCcw, Search, Star, X } from "lucide-react";
import { Github } from "../lib/icons";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, type Category, type Project, type Role, type Status } from "../lib/types";
import { openCase, Section, StatusBadge } from "../lib/ui";

type Sort = "relevance" | "updated" | "created" | "stars";
const STATUSES: Status[] = ["Production", "Complete", "Active", "In development", "Planning", "Archived"];

export function Catalog({ projects, loading, error, retry, role, setRole, user }: {
  projects: Project[]; loading: boolean; error?: string; retry: () => void; role: Role | null; setRole: (r: Role | null) => void; user: string;
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [tech, setTech] = useState("all");
  const [status, setStatus] = useState<Status | "all">("all");
  const [featured, setFeatured] = useState(false);
  const [sort, setSort] = useState<Sort>("relevance");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [preview, setPreview] = useState<Project | null>(null);

  const techs = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.tech))).sort((a, b) => a.localeCompare(b)), [projects]);
  const presentCats = useMemo(() => CATEGORIES.filter((c) => projects.some((p) => p.category === c)), [projects]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = projects.filter((p) =>
      (cat === "all" || p.category === cat) &&
      (tech === "all" || p.tech.includes(tech)) &&
      (status === "all" || p.status === status) &&
      (!featured || p.featured) &&
      (!role || p.roles.includes(role)) &&
      (!needle || [p.title, p.tagline, p.category, ...p.tech].join(" ").toLowerCase().includes(needle)),
    );
    const t = (s?: string) => (s ? new Date(s).getTime() : 0);
    return filtered.sort((a, b) =>
      sort === "updated" ? t(b.updatedAt) - t(a.updatedAt) :
      sort === "created" ? t(b.createdAt) - t(a.createdAt) :
      sort === "stars" ? (b.stars ?? 0) - (a.stars ?? 0) || b.weight - a.weight :
      Number(b.featured) - Number(a.featured) || b.weight - a.weight,
    );
  }, [projects, q, cat, tech, status, featured, role, sort]);

  const active = cat !== "all" || tech !== "all" || status !== "all" || featured || !!role || !!q;
  const reset = () => { setQ(""); setCat("all"); setTech("all"); setStatus("all"); setFeatured(false); setRole(null); };
  const sel = "rounded-lg border border-line bg-surface px-2.5 py-2 text-sm text-fg";

  return (
    <Section id="projects" eyebrow="Projects" title="Project catalog" intro={<>Public repositories sync automatically from <a className="text-accent hover:underline" href={`https://github.com/${user}`}>github.com/{user}</a>. Select a project name to open its details.</>}>
      <div className="card p-3">
        <div className="flex flex-col gap-2">
          <label className="relative w-full">
            <span className="sr-only">Search projects</span>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, tech, categoriesâ€¦" className="w-full rounded-lg border border-line bg-bg py-2 pl-9 pr-3 text-sm placeholder:text-muted/70" />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <label><span className="sr-only">Category</span><select className={sel} value={cat} onChange={(e) => setCat(e.target.value as Category | "all")}><option value="all">All categories</option>{presentCats.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label><span className="sr-only">Technology</span><select className={sel} value={tech} onChange={(e) => setTech(e.target.value)}><option value="all">All tech</option>{techs.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label><span className="sr-only">Status</span><select className={sel} value={status} onChange={(e) => setStatus(e.target.value as Status | "all")}><option value="all">Any status</option>{STATUSES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label><span className="sr-only">Sort by</span><select className={sel} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="relevance">Sort: relevance</option><option value="updated">Sort: last update</option><option value="created">Sort: created</option><option value="stars">Sort: stars</option></select></label>
            <button aria-pressed={featured} onClick={() => setFeatured((f) => !f)} className={`chip !px-3 !py-2 !text-sm ${featured ? "!border-accent !text-fg" : ""}`}><Star size={14} />Featured</button>
            <div className="flex rounded-lg border border-line p-0.5" role="group" aria-label="View">
              <button aria-pressed={view === "grid"} aria-label="Grid view" onClick={() => setView("grid")} className={`rounded-md p-1.5 ${view === "grid" ? "bg-raised text-fg" : "text-muted"}`}><LayoutGrid size={16} /></button>
              <button aria-pressed={view === "list"} aria-label="List view" onClick={() => setView("list")} className={`rounded-md p-1.5 ${view === "list" ? "bg-raised text-fg" : "text-muted"}`}><List size={16} /></button>
            </div>
          </div>
        </div>
        {active && (
          <div className="mt-2 flex items-center gap-2 px-1 text-xs text-muted">
            {role && <span className="chip !text-fg">Role: {role}</span>}
            <span aria-live="polite">{list.length} of {projects.length} shown</span>
            <button onClick={reset} className="ml-auto inline-flex items-center gap-1 hover:text-fg"><RotateCcw size={12} />Reset filters</button>
          </div>
        )}
      </div>

      <div className="mt-6">
        {error && (
          <div role="alert" className="card mb-4 flex items-center gap-3 border-warn/50 p-4 text-sm">
            <AlertTriangle size={18} className="text-warn" />
            <span className="flex-1">Live repository data couldn't load ({error}). Curated projects are still shown.</span>
            <button onClick={retry} className="btn-ghost !py-1.5">Retry</button>
          </div>
        )}
        {loading ? (
          <div className={view === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"} aria-busy="true" aria-label="Loading projects">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card animate-pulse p-5"><div className="h-3 w-24 rounded bg-raised" /><div className="mt-4 h-5 w-3/4 rounded bg-raised" /><div className="mt-3 h-3 w-full rounded bg-raised" /><div className="mt-2 h-3 w-2/3 rounded bg-raised" /></div>
            ))}
          </div>
        ) : list.length === 0 ? (
          <div className="card flex flex-col items-center p-12 text-center">
            <Search size={28} className="text-muted" />
            <p className="mt-3 font-medium">No projects match these filters</p>
            <p className="mt-1 text-sm text-muted">Try a different technology or role.</p>
            <button onClick={reset} className="btn-ghost mt-4">Reset filters</button>
          </div>
        ) : (
          <ul className={view === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "space-y-3"}>
            {list.map((p) => <Card key={p.slug} p={p} onPreview={() => setPreview(p)} />)}
          </ul>
        )}
      </div>
      <Preview p={preview} onClose={() => setPreview(null)} />
    </Section>
  );
}

function Card({ p, onPreview }: { p: Project; onPreview: () => void }) {
  return (
    <li>
      <button type="button" onClick={onPreview} aria-haspopup="dialog"
        className="card flex h-full w-full items-center justify-between gap-3 p-5 text-left font-semibold transition hover:border-accent/60 hover:text-accent">
        {p.title}
        <ChevronRight size={16} className="shrink-0 text-muted" aria-hidden />
      </button>
    </li>
  );
}

function Preview({ p, onClose }: { p: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!p) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus(); };
  }, [p, onClose]);
  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-50 flex justify-end bg-bg/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="preview-title" onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-md overflow-y-auto border-l border-line bg-surface p-6 outline-none" initial={{ x: 40 }} animate={{ x: 0 }} exit={{ x: 40 }}>
            <button onClick={onClose} className="float-right rounded-md p-1.5 text-muted hover:bg-raised" aria-label="Close preview"><X size={18} /></button>
            <p className="font-mono text-xs uppercase tracking-wider text-cyan">{p.category}</p>
            <h3 id="preview-title" className="mt-2 text-xl font-semibold">{p.title}</h3>
            <div className="mt-3 flex items-center gap-2"><StatusBadge status={p.status} />{p.visibility === "private" && <span className="chip"><Lock size={11} />Code not public</span>}</div>
            <p className="mt-4 text-sm leading-relaxed">{p.tagline}</p>
            {p.credit && <p className="mt-3 rounded-lg border border-line bg-raised p-3 text-xs text-muted">{p.credit}</p>}
            {p.caseStudy && <><h4 className="mt-5 text-sm font-semibold">Problem</h4><p className="mt-1 text-sm text-muted">{p.caseStudy.problem}</p></>}
            <h4 className="mt-5 text-sm font-semibold">Technology</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
            {p.roles.length > 0 && <><h4 className="mt-5 text-sm font-semibold">Relevant for</h4><p className="mt-1 text-sm text-muted">{p.roles.join(" Â· ")}</p></>}
            <div className="mt-6 flex flex-wrap gap-2">
              {p.caseStudy && <button onClick={() => { onClose(); openCase(p.slug); }} className="btn-primary">Read case study</button>}
              {p.repo && <a href={`https://github.com/Abdullah1Amer/${p.repo}`} className="btn-ghost" target="_blank" rel="noopener"><Github size={16} />Repository</a>}
              {p.demo && <a href={p.demo} className="btn-ghost" target="_blank" rel="noopener"><ExternalLink size={16} />Demo</a>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
