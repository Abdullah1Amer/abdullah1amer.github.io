import { useCallback, useEffect, useState } from "react";
import { HIDDEN_REPOS, TOPIC_CATEGORIES, projects as curated } from "../data/projects";
import { profile } from "../data/profile";
import type { Category, Project, RepoMeta, RepoSnapshot } from "./types";

const hidden = new Set(HIDDEN_REPOS.map((n) => n.toLowerCase()));

function classify(repo: RepoMeta): Category {
  const t = repo.topics.map((x) => x.toLowerCase());
  for (const [keys, cat] of TOPIC_CATEGORIES) if (keys.some((k) => t.includes(k))) return cat;
  if (repo.language === "PowerShell" || repo.language === "Shell") return "IT Automation";
  if (["TypeScript", "JavaScript", "HTML", "Vue", "Svelte"].includes(repo.language ?? "")) return "Web Applications";
  return "Other Engineering Projects";
}

function titleCase(name: string) {
  return name.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Merge live repo metadata into curated entries and add uncurated public repos. */
export function buildCatalog(snapshot: RepoSnapshot | null): Project[] {
  const byName = new Map((snapshot?.repos ?? []).map((r) => [r.name.toLowerCase(), r]));
  const out: Project[] = curated.map((p) => {
    const r = p.repo ? byName.get(p.repo.toLowerCase()) : undefined;
    if (!r) return p;
    return {
      ...p,
      createdAt: r.createdAt,
      updatedAt: r.pushedAt,
      stars: r.stars,
      hasDocs: r.hasReadme,
      demo: p.demo ?? r.homepage ?? undefined,
      tech: Array.from(new Set([...p.tech, ...Object.keys(r.languages)])),
    };
  });
  const curatedRepos = new Set(curated.filter((p) => p.repo).map((p) => p.repo!.toLowerCase()));
  for (const r of snapshot?.repos ?? []) {
    const key = r.name.toLowerCase();
    if (hidden.has(key) || curatedRepos.has(key) || r.fork) continue;
    out.push({
      slug: `repo-${key}`,
      title: titleCase(r.name),
      tagline: r.description ?? (r.empty ? "Public repository with no published commits." : "Public repository"),
      category: classify(r),
      status: r.archived ? "Archived" : r.empty ? "Planning" : "Active",
      featured: false,
      weight: 10,
      roles: [],
      tech: Array.from(new Set([...(r.language ? [r.language] : []), ...r.topics])),
      repo: r.name,
      demo: r.homepage ?? undefined,
      visibility: "public",
      createdAt: r.createdAt,
      updatedAt: r.pushedAt,
      stars: r.stars,
      hasDocs: r.hasReadme,
    });
  }
  return out;
}

type State = { status: "loading" | "ready" | "error"; snapshot: RepoSnapshot | null; error?: string };

/** Loads the build-time snapshot; falls back to the live GitHub API; never throws. */
export function useRepos() {
  const [state, setState] = useState<State>({ status: "loading", snapshot: null });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, status: "loading" }));
    try {
      const res = await fetch("/data/repos.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`snapshot ${res.status}`);
      const snap = (await res.json()) as RepoSnapshot;
      if (!snap.repos?.length) throw new Error("empty snapshot");
      setState({ status: "ready", snapshot: snap });
    } catch {
      try {
        const res = await fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) throw new Error(res.status === 403 ? "GitHub API rate limit reached" : `GitHub API ${res.status}`);
        const raw = (await res.json()) as any[];
        const repos: RepoMeta[] = raw.map((r) => ({
          name: r.name, fullName: r.full_name, description: r.description, url: r.html_url, homepage: r.homepage || null,
          language: r.language, languages: r.language ? { [r.language]: 1 } : {}, topics: r.topics ?? [], stars: r.stargazers_count,
          forks: r.forks_count, fork: r.fork, archived: r.archived, empty: r.size === 0, hasReadme: false, license: r.license?.spdx_id ?? null,
          createdAt: r.created_at, updatedAt: r.updated_at, pushedAt: r.pushed_at,
        }));
        setState({ status: "ready", snapshot: { user: profile.githubUser, generatedAt: new Date().toISOString(), source: "live", repos } });
      } catch (e) {
        setState({ status: "error", snapshot: null, error: (e as Error).message });
      }
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, retry: load };
}

export function relTime(iso?: string) {
  if (!iso) return "";
  const days = Math.round((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.round(days / 30)}mo ago`;
  return `${(days / 365).toFixed(1)}y ago`;
}
