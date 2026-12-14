import { animate, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { Github } from "../lib/icons";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { profile } from "../data/profile";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [to, reduce]);
  return <>{v}{suffix}</>;
}

const LINES = [
  ["whoami", `${profile.name}, ${profile.headline}`],
  ["focus", "infrastructure · security · automation · consulting"],
  ["uptime", `${profile.yearsExperience} years in IT`],
  ["status", "open to senior infrastructure, security & IT leadership roles"],
];

export function Hero({ stats }: { stats: { caseStudies: number; roles: number } }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onMove = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || reduce) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div id="top" ref={ref} onPointerMove={onMove} className="relative overflow-hidden pt-14">
      <div aria-hidden className="glow absolute inset-0" />
      <div aria-hidden className="grid-bg absolute inset-0" />
      <div className="relative mx-auto grid max-w-page gap-12 px-5 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="eyebrow flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-ok" aria-hidden />Available for opportunities</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {profile.name}
            <span className="mt-2 block text-gradient">{profile.headline}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{profile.summary[0]}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{profile.location}</span>
            <span className="inline-flex items-center gap-1.5"><Briefcase size={14} />{profile.yearsExperience} years experience</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#case-studies" className="btn-primary">View case studies <ArrowRight size={16} /></a>
            <a href="#recruiters" className="btn-ghost">30-second overview</a>
            <a href={profile.github} className="btn-ghost" rel="noopener" target="_blank"><Github size={16} />GitHub</a>
          </div>
        </motion.div>

        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }} className="glass rounded-2xl shadow-2xl shadow-accent/5">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-muted">~/profile</span>
          </div>
          <dl className="space-y-3 p-5 font-mono text-[13px]">
            {LINES.map(([k, v], i) => (
              <motion.div key={k} initial={reduce ? false : { opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.12 }}>
                <dt className="text-cyan">$ {k}</dt>
                <dd className="pl-4 text-fg/90">{v}</dd>
              </motion.div>
            ))}
          </dl>
          <div className="grid grid-cols-3 border-t border-line text-center">
            {[
              { n: profile.yearsExperience, s: "+", l: "years in IT" },
              { n: stats.caseStudies, s: "", l: "case studies" },
              { n: stats.roles, s: "", l: "target roles" },
            ].map((x) => (
              <div key={x.l} className="border-line p-4 [&:not(:last-child)]:border-r">
                <div className="text-2xl font-semibold"><Counter to={x.n} suffix={x.s} /></div>
                <div className="text-xs text-muted">{x.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
