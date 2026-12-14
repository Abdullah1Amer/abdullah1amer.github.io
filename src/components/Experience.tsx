import { Award, BookOpen, FileDown, GraduationCap } from "lucide-react";
import { certifications, education, experience, languages, learning, profile, training } from "../data/profile";
import { Reveal, Section } from "../lib/ui";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Professional experience" title="Where the work happens" intro={`${profile.yearsExperience} years across IT operations, infrastructure, security and consulting.`}>
      <ol className="relative ml-3 border-l border-line">
        {experience.map((e, i) => (
          <li key={e.title} className="mb-8 ml-6">
            <Reveal delay={i * 0.05}>
              <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg bg-gradient-to-br from-accent to-cyan" aria-hidden />
              <p className="font-mono text-xs text-cyan">{e.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{e.title}</h3>
              <p className="text-sm text-muted">{e.org}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm marker:text-muted">
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Credentials() {
  return (
    <Section id="certifications" eyebrow="Education & certifications" title="Credentials and current learning">
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className="card p-6">
          <h3 className="flex items-center gap-2 font-semibold"><GraduationCap size={18} className="text-cyan" />Education</h3>
          <ul className="mt-4 space-y-4">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-medium">{e.title}</p>
                <p className="text-sm text-muted">{e.org} · {e.status}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="card p-6" delay={0.05}>
          <h3 className="flex items-center gap-2 font-semibold"><Award size={18} className="text-cyan" />Certifications</h3>
          {certifications.length ? (
            <ul className="mt-4 space-y-2.5">
              {certifications.map((c) => (
                <li key={c.name}>
                  {c.url ? <a href={c.url} className="font-medium hover:text-accent" rel="noopener" target="_blank">{c.name}</a> : <p className="font-medium">{c.name}</p>}
                  {(c.issuer || c.year) && <p className="text-sm text-muted">{[c.issuer, c.year].filter(Boolean).join(" · ")}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-muted">Industry certifications will be listed here with verification links as they are earned. Coursework and security training are covered under current learning.</p>
          )}
          {training.length > 0 && (
            <>
              <h4 className="mt-6 text-sm font-semibold text-muted">Courses, exam passed</h4>
              <ul className="mt-2 flex flex-wrap gap-1.5">{training.map((t) => <li key={t} className="chip !text-fg">{t}</li>)}</ul>
            </>
          )}
        </Reveal>
        <Reveal className="card p-6" delay={0.1}>
          <h3 className="flex items-center gap-2 font-semibold"><BookOpen size={18} className="text-cyan" />Current learning objectives</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {learning.map((l) => <li key={l} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warn" aria-hidden />{l}</li>)}
          </ul>
          <h3 className="mt-6 text-sm font-semibold text-muted">Languages</h3>
          <p className="mt-2 text-sm">{languages.join(" · ")}</p>
        </Reveal>
      </div>
      <Reveal className="card mt-4 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center" delay={0.1}>
        <div>
          <h3 className="flex items-center gap-2 font-semibold"><FileDown size={18} className="text-cyan" />Download CV</h3>
          <p className="mt-1 text-sm text-muted">{profile.cv ? "Two-page PDF: experience, projects, skills, education and certifications." : "The full CV, including earlier roles and references, is available on request."}</p>
        </div>
        {profile.cv ? <a href={profile.cv} className="btn-primary" download>Download CV</a> : <a href="#contact" className="btn-ghost">Request CV</a>}
      </Reveal>
    </Section>
  );
}
