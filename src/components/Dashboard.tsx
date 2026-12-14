import { motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { useMemo } from "react";
import type { Project, RepoSnapshot } from "../lib/types";
import { relTime } from "../lib/repos";
import { HIDDEN_REPOS } from "../data/projects";

const HIDDEN = new Set(HIDDEN_REPOS.map((x) => x.toLowerCase()));
import { Reveal, Section } from "../lib/ui";

const COLORS = ["bg-accent", "bg-cyan", "bg-ok", "bg-warn", "bg-muted"];

function Bar({ label, value, max, i }: { label: string; value: number; max: number; i: number }) {
  const reduce = useReducedMotion();
  return (
    <li className="grid grid-cols-[9rem_1fr_2rem] items-center gap-3 text-sm">
      <span className="truncate text-muted" title={label}>{label}</span>
      <span className="h-2 overflow-hidden rounded-full bg-raised">
        <motion.span className={`block h-full rounded-full ${COLORS[i % COLORS.length]}`} initial={reduce ? false : { width: 0 }} whileInView={{ width: `${(value / max) * 100}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={reduce ? { width: `${(value / max) * 100}%` } : undefined} />
      </span>
      <span className="text-right font-mono tabular-nums">{value}</span>
    </li>
  );
}

export function Dashboard({ snapshot, projects }: { snapshot: RepoSnapshot | null; projects: Project[] }) {
  const m = useMemo(() => {
    const repos = (snapshot?.repos ?? []).filter((r) => !r.fork && !HIDDEN.has(r.name.toLowerCase()));
    const withCode = repos.filter((r) => !r.empty);
    const halfYear = Date.now() - 182 * 86_400_000;
    const active = withCode.filter((r) => new Date(r.pushedAt).getTime() > halfYear);
    const langs: Record<string, number> = {};
    withCode.forEach((r) => r.language && (langs[r.language] = (langs[r.language] ?? 0) + 1));
    const cats: Record<string, number> = {};
    projects.forEach((p) => (cats[p.category] = (cats[p.category] ?? 0) + 1));
    const tech: Record<string, number> = {};
    projects.forEach((p) => p.tech.forEach((t) => (tech[t] = (tech[t] ?? 0) + 1)));
    const documented = withCode.filter((r) => r.hasReadme).length;
    const timeline = [...repos].sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
    const lastPush = [...withCode].sort((a, b) => +new Date(b.pushedAt) - +new Date(a.pushedAt))[0];
    return { repos, withCode, active, langs, cats, tech, documented, timeline, lastPush };
  }, [snapshot, projects]);

  const sortE = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]);
  const docPct = m.withCode.length ? Math.round((m.documented / m.withCode.length) * 100) : 0;
  const stats = [
    { label: "Portfolio repositories", value: m.repos.length, hint: `${m.withCode.length} with code` },
    { label: "Active (last 6 months)", value: m.active.length, hint: m.lastPush ? `last push ${relTime(m.lastPush.pushedAt)}` : "" },
    { label: "Featured projects", value: projects.filter((p) => p.featured).length, hint: "public + write-ups" },
    { label: "Documentation coverage", value: `${docPct}%`, hint: `${m.documented}/${m.withCode.length} repos have a README` },
  ];

  return (
    <Section id="dashboard" eyebrow="Engineering dashboard" title="Verified metrics" intro="Computed from GitHub's API at build time and from the catalog above. Nothing on this panel is typed in by hand.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.04} className="card p-5">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums">{s.value}</p>
            <p className="mt-1 text-xs text-muted">{s.hint}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Reveal className="card p-5">
          <h3 className="font-semibold">Primary languages</h3>
          <p className="text-xs text-muted">Public repos with code</p>
          <ul className="mt-4 space-y-2.5">{sortE(m.langs).map(([k, v], i) => <Bar key={k} label={k} value={v} max={Math.max(...Object.values(m.langs), 1)} i={i} />)}</ul>
        </Reveal>
        <Reveal className="card p-5" delay={0.05}>
          <h3 className="font-semibold">Project categories</h3>
          <p className="text-xs text-muted">All catalog entries</p>
          <ul className="mt-4 space-y-2.5">{sortE(m.cats).map(([k, v], i) => <Bar key={k} label={k} value={v} max={Math.max(...Object.values(m.cats), 1)} i={i} />)}</ul>
        </Reveal>
        <Reveal className="card p-5" delay={0.1}>
          <h3 className="font-semibold">Technology distribution</h3>
          <p className="text-xs text-muted">Top 8 across all projects</p>
          <ul className="mt-4 space-y-2.5">{sortE(m.tech).slice(0, 8).map(([k, v], i) => <Bar key={k} label={k} value={v} max={Math.max(...Object.values(m.tech), 1)} i={i} />)}</ul>
        </Reveal>
      </div>
      <Reveal className="card mt-4 p-5">
        <h3 className="font-semibold">Portfolio timeline</h3>
        <ol className="mt-4 flex gap-0 overflow-x-auto pb-2">
          {m.timeline.map((r) => (
            <li key={r.name} className="relative min-w-[10rem] flex-1 border-t-2 border-line pt-4 pr-4">
              <span className="absolute -top-[7px] left-0 h-3 w-3 rounded-full border-2 border-surface bg-accent" aria-hidden />
              <p className="font-mono text-xs text-cyan">{new Date(r.createdAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}</p>
              <p className="mt-1 truncate text-sm font-medium" title={r.name}>{r.name}</p>
              <p className="text-xs text-muted">{r.empty ? "empty" : r.language ?? "—"}</p>
            </li>
          ))}
        </ol>
      </Reveal>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted"><Info size={13} />
        {snapshot?.generatedAt ? `Data ${snapshot.source === "live" ? "fetched live" : "synced"} ${relTime(snapshot.generatedAt)} · ` : ""}
        Training, empty and third-party-branded repos are excluded. Private client work counts in categories, never in repository metrics.
      </p>
    </Section>
  );
}
