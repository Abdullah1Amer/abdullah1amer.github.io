import { Check, Copy, Mail } from "lucide-react";
import { Github, Linkedin } from "../lib/icons";
import { profile } from "../data/profile";
import { Reveal, Section, useCopy } from "../lib/ui";

export function Contact() {
  const { copied, copy } = useCopy();
  const channels = [
    profile.email && { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    profile.linkedin && { icon: Linkedin, label: "LinkedIn", value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin },
    { icon: Github, label: "GitHub", value: `github.com/${profile.githubUser}`, href: profile.github },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href: string }[];

  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk about your infrastructure" intro="For full-time roles, consulting engagements or a second opinion on an IT plan.">
      <div className="grid gap-4 md:grid-cols-3">
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.05} className="card flex items-center gap-4 p-5">
            <c.icon size={22} className="shrink-0 text-cyan" />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted">{c.label}</p>
              <a href={c.href} target={c.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener" className="block truncate font-medium hover:text-accent">{c.value}</a>
            </div>
            <button onClick={() => copy(c.value, c.label)} className="rounded-md p-2 text-muted hover:bg-raised hover:text-fg" aria-label={`Copy ${c.label}`}>
              {copied === c.label ? <Check size={16} className="text-ok" /> : <Copy size={16} />}
            </button>
          </Reveal>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">{copied ? `${copied} copied` : ""}</span>
    </Section>
  );
}
