import { MotionConfig } from "framer-motion";
import { useMemo, useState } from "react";
import { About } from "./components/About";
import { Catalog } from "./components/Catalog";
import { CaseStudies } from "./components/CaseStudies";
import { CommandPalette } from "./components/CommandPalette";
import { Contact } from "./components/Contact";
import { Dashboard } from "./components/Dashboard";
import { Credentials, Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Labs } from "./components/Labs";
import { Nav } from "./components/Nav";
import { Recruiter } from "./components/Recruiter";
import { Skills } from "./components/Skills";
import { profile } from "./data/profile";
import { buildCatalog, useRepos } from "./lib/repos";
import { ROLES, type Role } from "./lib/types";

export default function App() {
  const { status, snapshot, error, retry } = useRepos();
  const [role, setRole] = useState<Role | null>(null);
  const [palette, setPalette] = useState(false);
  const projects = useMemo(() => buildCatalog(snapshot), [snapshot]);

  return (
    <MotionConfig reducedMotion="user">
      <Nav onPalette={() => setPalette(true)} />
      <main id="main">
        <Hero stats={{ caseStudies: projects.filter((p) => p.caseStudy).length, roles: ROLES.length }} />
        <Recruiter projects={projects} role={role} setRole={setRole} />
        <About />
        <Skills />
        <Experience />
        <Catalog projects={projects} loading={status === "loading"} error={status === "error" ? error : undefined} retry={retry} role={role} setRole={setRole} user={profile.githubUser} />
        <CaseStudies projects={projects} />
        <Labs projects={projects} />
        <Dashboard snapshot={snapshot} projects={projects} />
        <Credentials />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name} · <span lang="ar" dir="rtl">{profile.nameAr}</span></p>
          <p>No trackers, no cookies. Built with React, TypeScript and Tailwind; deployed by GitHub Actions. Press <span className="kbd">Ctrl K</span> or <span className="kbd">/</span> to search.</p>
        </div>
      </footer>
      <CommandPalette open={palette} setOpen={setPalette} projects={projects} />
    </MotionConfig>
  );
}
