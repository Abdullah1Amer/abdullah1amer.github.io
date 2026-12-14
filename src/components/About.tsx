import { CheckCircle2 } from "lucide-react";
import { expertise, profile } from "../data/profile";
import { Reveal, Section } from "../lib/ui";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Infrastructure engineer who also writes the tools">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          {profile.summary.map((p) => <p key={p} className="mb-4 text-lg leading-relaxed text-fg/90">{p}</p>)}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {profile.mindset.map((m) => (
              <div key={m.title} className="rounded-xl border border-line bg-raised/50 p-4">
                <h3 className="font-medium">{m.title}</h3>
                <p className="mt-1 text-sm text-muted">{m.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
        {/* Bento grid of expertise areas */}
        <div className="grid auto-rows-fr gap-3 sm:grid-cols-2">
          {expertise.map((e, i) => (
            <Reveal key={e.area} delay={i * 0.04} className={`card group p-5 transition hover:border-accent/50 ${i === 0 ? "sm:col-span-2" : ""}`}>
              <h3 className="font-semibold">{e.area}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {e.points.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-ok" />{p}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
