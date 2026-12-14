import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ExternalLink, Lock, X } from "lucide-react";
import { Github } from "../lib/icons";
import { useEffect, useRef, useState } from "react";
import type { ArchLayer, Project } from "../lib/types";
import { closeCase, openCase, Reveal, Section, StatusBadge, useHashRoute } from "../lib/ui";

export function CaseStudies({ projects }: { projects: Project[] }) {
  const cases = projects.filter((p) => p.caseStudy).sort((a, b) => b.weight - a.weight);
  return (
    <Section id="case-studies" eyebrow="Case studies" title="Problems, decisions and outcomes" intro="Each case study covers the business problem, the architecture, the security decisions and only the results that can be verified. Where results aren't measured yet, the section says so.">
      <div className="grid gap-4 md:grid-cols-2">
        {cases.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.04} className={i === 0 ? "md:col-span-2" : ""}>
            <button onClick={() => openCase(p.slug)} className="card group relative h-full w-full overflow-hidden p-6 text-left transition hover:border-accent/60">
              <div aria-hidden className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl transition group-hover:bg-cyan/15" />
              <div className="relative flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan">{p.category}</span>
                <StatusBadge status={p.status} />
                {p.visibility === "private" && <span className="chip"><Lock size={11} />Code not public</span>}
              </div>
              <h3 className="relative mt-3 text-xl font-semibold group-hover:text-accent">{p.title}</h3>
              <p className="relative mt-2 max-w-3xl text-muted">{p.caseStudy!.problem}</p>
              <span className="relative mt-4 inline-flex items-center gap-1 text-sm text-accent">Read the case study <ArrowRight size={15} className="transition group-hover:translate-x-0.5" /></span>
            </button>
          </Reveal>
        ))}
      </div>
      <CaseModal projects={cases} />
    </Section>
  );
}

function CaseModal({ projects }: { projects: Project[] }) {
  const slug = useHashRoute();
  const p = projects.find((x) => x.slug === slug) ?? null;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!p) return;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCase();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [p]);

  return (
    <AnimatePresence>
      {p?.caseStudy && (
        <motion.div className="fixed inset-0 z-50 overflow-y-auto bg-bg/80 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCase}>
          <motion.article ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="case-title" onClick={(e) => e.stopPropagation()}
            initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.25 }}
            className="mx-auto my-6 max-w-4xl rounded-2xl border border-line bg-surface p-6 outline-none sm:my-12 sm:p-10">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan">{p.category}</span>
                  <StatusBadge status={p.status} />
                  {p.visibility === "private" && <span className="chip"><Lock size={11} />Code not public</span>}
                </div>
                <h2 id="case-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h2>
                <p className="mt-2 text-muted">{p.tagline}</p>
              </div>
              <button onClick={closeCase} className="rounded-lg p-2 text-muted hover:bg-raised" aria-label="Close case study"><X size={20} /></button>
            </div>
            {p.credit && <p className="mt-4 rounded-lg border border-line bg-raised p-3 text-sm text-muted">{p.credit}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {p.repo && <a className="btn-ghost" href={`https://github.com/Abdullah1Amer/${p.repo}`} target="_blank" rel="noopener"><Github size={16} />Repository</a>}
              {p.demo && <a className="btn-ghost" href={p.demo} target="_blank" rel="noopener"><ExternalLink size={16} />Live demo</a>}
            </div>

            <CaseBody p={p} />
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CaseBody({ p }: { p: Project }) {
  const c = p.caseStudy!;
  return (
    <div className="mt-8 space-y-8">
      <Block title="Overview"><p>{c.overview}</p></Block>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-raised/50 p-5"><h3 className="eyebrow">Business problem</h3><p className="mt-2 text-sm">{c.problem}</p></div>
        <div className="rounded-xl border border-line bg-raised/50 p-5"><h3 className="eyebrow">Objectives</h3><Bullets items={c.objectives} /></div>
      </div>
      <Block title="Solution"><p>{c.solution}</p></Block>
      <Block title="System architecture"><ArchDiagram layers={c.architecture} /></Block>
      <Block title="Technology stack"><ul className="flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="chip !text-fg">{t}</li>)}</ul></Block>
      <Expand title="Key features" items={c.features} open />
      <Expand title="Implementation approach" items={c.implementation} />
      <Expand title="Security considerations" items={c.security} open />
      <details className="group rounded-xl border border-line" open>
        <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-semibold">Challenges and solutions<ChevronDown size={18} className="transition group-open:rotate-180" /></summary>
        <div className="grid gap-3 px-4 pb-4 md:grid-cols-2">
          {c.challenges.map((x) => (
            <div key={x.challenge} className="rounded-lg bg-raised/60 p-4 text-sm">
              <p className="font-medium">{x.challenge}</p>
              <p className="mt-2 text-muted"><span className="text-ok">→</span> {x.solution}</p>
            </div>
          ))}
        </div>
      </details>
      <Block title="Results">
        {c.results.length ? <Bullets items={c.results} tone="ok" /> : <p className="text-sm text-muted">No measured outcomes are published for this project yet, so none are claimed.</p>}
      </Block>
      <Expand title="Future improvements" items={c.future} />
      {c.documentation && <p className="text-sm"><a className="text-accent hover:underline" href={c.documentation} target="_blank" rel="noopener">Repository documentation →</a></p>}
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h3 className="mb-3 text-lg font-semibold">{title}</h3><div className="leading-relaxed text-fg/90">{children}</div></section>;
}
function Bullets({ items, tone }: { items: string[]; tone?: "ok" }) {
  return <ul className="mt-2 space-y-1.5 text-sm">{items.map((i) => <li key={i} className="flex gap-2"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone === "ok" ? "bg-ok" : "bg-cyan"}`} aria-hidden />{i}</li>)}</ul>;
}
function Expand({ title, items, open }: { title: string; items: string[]; open?: boolean }) {
  return (
    <details className="group rounded-xl border border-line" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-semibold">{title}<ChevronDown size={18} className="transition group-open:rotate-180" /></summary>
      <div className="px-4 pb-4"><Bullets items={items} /></div>
    </details>
  );
}

/** Layered architecture diagram. Selecting a node shows its note and highlights neighbouring layers. */
export function ArchDiagram({ layers }: { layers: ArchLayer[] }) {
  const [sel, setSel] = useState<{ l: number; n: number } | null>(null);
  const note = sel ? layers[sel.l].nodes[sel.n] : null;
  return (
    <div>
      <div className="relative overflow-x-auto rounded-xl border border-line bg-bg/60 p-4">
        <div className="flex min-w-max items-stretch gap-3">
          {layers.map((layer, li) => {
            const near = sel && Math.abs(sel.l - li) <= 1;
            return (
              <div key={layer.name} className="flex items-center gap-3">
                <div className={`w-44 rounded-xl border p-3 transition ${near ? "border-accent/60 bg-accent/5" : "border-line"}`}>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">{layer.name}</p>
                  <ul className="space-y-1.5">
                    {layer.nodes.map((node, ni) => {
                      const on = sel?.l === li && sel?.n === ni;
                      return (
                        <li key={node.label}>
                          <button onClick={() => setSel(on ? null : { l: li, n: ni })} aria-pressed={on}
                            className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${on ? "border-cyan bg-cyan/10 text-fg" : "border-line bg-surface hover:border-accent/60"}`}>
                            {node.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                {li < layers.length - 1 && (
                  <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden className={near ? "text-accent" : "text-line"}>
                    <path d="M0 6h18m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-2 min-h-[1.5rem] text-sm text-muted" aria-live="polite">
        {note ? <><span className="text-fg">{note.label}</span>{note.note ? `: ${note.note}` : ""}</> : "Select a component to see its role."}
      </p>
    </div>
  );
}
