import { Check, Target } from "lucide-react";
import { expertise, profile } from "../data/profile";
import { ROLES, type Project, type Role } from "../lib/types";
import { openCase, Reveal, Section } from "../lib/ui";

export function Recruiter({ projects, role, setRole }: { projects: Project[]; role: Role | null; setRole: (r: Role | null) => void }) {
  const top = projects.filter((p) => p.caseStudy && (!role || p.roles.includes(role))).sort((a, b) => b.weight - a.weight).slice(0, 3);
  const contactReady = Boolean(profile.email || profile.linkedin);

  return (
    <Section id="recruiters" eyebrow="For recruiters" title="The 30-second version" intro="Pick the role you're hiring for. The projects below, and the full catalog further down, filter to match.">
      <div role="group" aria-label="Filter by target role" className="flex flex-wrap gap-2">
        <button onClick={() => setRole(null)} aria-pressed={role === null} className={`chip !px-3 !py-1.5 !text-sm ${role === null ? "!border-accent !text-fg" : "hover:!text-fg"}`}>All roles</button>
        {ROLES.map((r) => (
          <button key={r} onClick={() => setRole(r === role ? null : r)} aria-pressed={role === r} className={`chip !px-3 !py-1.5 !text-sm ${role === r ? "!border-accent !bg-accent/15 !text-fg" : "hover:!text-fg"}`}>
            {role === r && <Check size={13} />}{r}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Reveal className="card p-6">
          <h3 className="text-sm font-semibold text-muted">Who</h3>
          <p className="mt-2 text-lg font-medium">{profile.name}: {profile.headline}, {profile.yearsExperience} years in IT, based in {profile.location}.</p>
          <p className="mt-3 text-sm text-muted">Runs IT operations for a multi-company group and consults independently. CCNA, Network+, MCSA / MCSE, ITIL 4. Builds and runs infrastructure, then writes the tooling around it.</p>
        </Reveal>
        <Reveal className="card p-6" delay={0.05}>
          <h3 className="text-sm font-semibold text-muted">Problems I solve</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {profile.problems.map((p) => <li key={p} className="flex gap-2"><Target size={15} className="mt-0.5 shrink-0 text-cyan" />{p}</li>)}
          </ul>
        </Reveal>
        <Reveal className="card p-6" delay={0.1}>
          <h3 className="text-sm font-semibold text-muted">Strongest capabilities</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {expertise.map((e) => <li key={e.area} className="chip !text-fg">{e.area}</li>)}
          </ul>
          <h3 className="mt-5 text-sm font-semibold text-muted">How I work</h3>
          <p className="mt-2 text-sm">{profile.mindset.map((m) => m.title).join(" · ")}</p>
        </Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto]">
        <Reveal className="card p-6">
          <h3 className="text-sm font-semibold text-muted">Most relevant{role ? ` for ${role}` : ""}</h3>
          {top.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No case study is tagged for this role yet. See the full catalog below.</p>
          ) : (
            <ol className="mt-3 grid gap-3 sm:grid-cols-3">
              {top.map((p, i) => (
                <li key={p.slug}>
                  <button onClick={() => openCase(p.slug)} className="group h-full w-full rounded-xl border border-line bg-raised/60 p-4 text-left transition hover:border-accent/60">
                    <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                    <span className="mt-1 block font-medium group-hover:text-accent">{p.title}</span>
                    <span className="mt-1 block text-xs text-muted">{p.category}</span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </Reveal>
        <Reveal className="card flex flex-col justify-center p-6 lg:w-72" delay={0.05}>
          <h3 className="text-sm font-semibold text-muted">Contact</h3>
          <a href="#contact" className="btn-primary mt-3 justify-center">{contactReady ? "Get in touch" : "How to reach me"}</a>
        </Reveal>
      </div>
    </Section>
  );
}
