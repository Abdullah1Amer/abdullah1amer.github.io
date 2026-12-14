import { useState } from "react";
import { techMatrix, type Evidence } from "../data/profile";
import { Section } from "../lib/ui";

const EV: Record<Evidence, { label: string; dot: string }> = {
  production: { label: "Used in production", dot: "bg-ok" },
  project: { label: "Used in projects", dot: "bg-accent" },
  learning: { label: "Learning", dot: "bg-warn" },
};

export function Skills() {
  const [filter, setFilter] = useState<Evidence | "all">("all");
  const [focus, setFocus] = useState<{ name: string; where: string; evidence: Evidence } | null>(techMatrix[0].items[0]);

  return (
    <Section id="skills" eyebrow="Technical skills" title="Technology matrix" intro="These aren't self-ratings. Each item says where it was actually used. Hover or focus an item for the evidence.">
      <div role="group" aria-label="Filter by evidence" className="mb-6 flex flex-wrap gap-2">
        {(["all", "production", "project", "learning"] as const).map((k) => (
          <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)} className={`chip !px-3 !py-1.5 !text-sm ${filter === k ? "!border-accent !text-fg" : "hover:!text-fg"}`}>
            {k !== "all" && <span className={`h-2 w-2 rounded-full ${EV[k].dot}`} aria-hidden />}
            {k === "all" ? "All" : EV[k].label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {techMatrix.map((g) => (
            <div key={g.group} className="card p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => {
                  const dim = filter !== "all" && filter !== it.evidence;
                  return (
                    <li key={it.name}>
                      <button
                        onMouseEnter={() => setFocus(it)} onFocus={() => setFocus(it)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-sm transition ${dim ? "border-line/50 text-muted/50" : "border-line bg-raised hover:border-accent/60"} ${focus?.name === it.name ? "!border-cyan" : ""}`}
                        aria-describedby="skill-evidence"
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${EV[it.evidence].dot}`} aria-hidden />{it.name}
                        <span className="sr-only">: {EV[it.evidence].label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <aside id="skill-evidence" aria-live="polite" className="card h-fit p-5 lg:sticky lg:top-20">
          <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Evidence</h3>
          {focus ? (
            <>
              <p className="mt-3 text-lg font-semibold">{focus.name}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted"><span className={`h-2 w-2 rounded-full ${EV[focus.evidence].dot}`} />{EV[focus.evidence].label}</p>
              <p className="mt-3 text-sm">{focus.where}</p>
            </>
          ) : <p className="mt-3 text-sm text-muted">Select a technology to see where it was used.</p>}
        </aside>
      </div>
    </Section>
  );
}
