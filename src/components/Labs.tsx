import { Lock, Server, ShieldCheck } from "lucide-react";
import type { Category, Project } from "../lib/types";
import { openCase, Reveal, Section, StatusBadge } from "../lib/ui";

const LABS: { key: string; title: string; icon: typeof Server; cats: Category[]; practice: string[] }[] = [
  {
    key: "infra",
    title: "Infrastructure Lab",
    icon: Server,
    cats: ["Infrastructure", "Networking", "Cloud", "DevOps"],
    practice: [
      "Hypervisor-first: every server role runs as a VM with scheduled backups",
      "Identity through Active Directory; policy through GPO, not per-machine settings",
      "Changes inside a fixed maintenance window, backup before change",
      "Network and low-current design done before construction, not after",
    ],
  },
  {
    key: "cyber",
    title: "Cybersecurity Lab",
    icon: ShieldCheck,
    cats: ["Cybersecurity"],
    practice: [
      "Investigations mapped to MITRE ATT&CK techniques",
      "Every finding becomes a hunt script or a detection rule",
      "Secrets in environment variables, never in repos (audited on this account)",
      "Web application testing practice with Burp Suite (in progress)",
    ],
  },
];

export function Labs({ projects }: { projects: Project[] }) {
  return (
    <Section id="labs" eyebrow="Labs" title="Infrastructure and security practice" intro="How I build and defend environments, with the projects that show it. Client-identifying details, internal addresses and hostnames are deliberately left out.">
      <div className="grid gap-4 lg:grid-cols-2">
        {LABS.map((lab, i) => {
          const items = projects.filter((p) => lab.cats.includes(p.category)).sort((a, b) => b.weight - a.weight);
          const Icon = lab.icon;
          return (
            <Reveal key={lab.key} delay={i * 0.05} className="card p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold"><Icon size={20} className="text-cyan" />{lab.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {lab.practice.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{x}</li>)}
              </ul>
              <h4 className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">Work</h4>
              <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
                {items.map((p) => (
                  <li key={p.slug} className="flex items-center gap-3 p-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p.title}</p>
                      <p className="truncate text-xs text-muted">{p.tagline}</p>
                    </div>
                    {p.visibility === "private" && <Lock size={12} className="shrink-0 text-muted" aria-label="Code not public" />}
                    <StatusBadge status={p.status} />
                    {p.caseStudy && <button onClick={() => openCase(p.slug)} className="shrink-0 text-xs text-accent hover:underline">Open</button>}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
