#!/usr/bin/env node
/**
 * Pulls public repository metadata for the portfolio owner and writes
 * public/data/repos.json. Runs in GitHub Actions before every build and on a
 * daily schedule, so new public repos appear without manual edits.
 *
 * - Uses GITHUB_TOKEN when present (5,000 req/h), otherwise unauthenticated (60 req/h).
 * - Retries on network errors and secondary rate limits, with backoff.
 * - If GitHub is unreachable, keeps the last good snapshot and exits 0,
 *   so a GitHub outage never breaks a deploy.
 * - Never writes private repositories, tokens or file contents.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const USER = process.env.PORTFOLIO_USER || "Abdullah1Amer";
const TOKEN = process.env.GITHUB_TOKEN || "";
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../public/data/repos.json");
const API = "https://api.github.com";

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": `${USER}-portfolio-sync`,
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function gh(path, { allow404 = false, attempts = 4 } = {}) {
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(`${API}${path}`, { headers });
      if (res.status === 404 && allow404) return null;
      const remaining = Number(res.headers.get("x-ratelimit-remaining") ?? "1");
      if ((res.status === 403 || res.status === 429) && (remaining === 0 || res.headers.get("retry-after"))) {
        const reset = Number(res.headers.get("x-ratelimit-reset") ?? 0) * 1000;
        const wait = Math.min(Math.max(reset - Date.now(), 2000), 60_000);
        console.warn(`rate limited on ${path}; waiting ${Math.round(wait / 1000)}s`);
        await sleep(wait);
        continue;
      }
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return await res.json();
    } catch (err) {
      if (i === attempts) throw err;
      await sleep(500 * 2 ** i);
    }
  }
  throw new Error(`gave up on ${path}`);
}

async function main() {
  const repos = [];
  for (let page = 1; page < 10; page++) {
    const batch = await gh(`/users/${USER}/repos?type=owner&per_page=100&page=${page}&sort=pushed`);
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  const out = [];
  for (const r of repos) {
    if (r.private) continue; // defence in depth: the endpoint only returns public repos
    const empty = r.size === 0;
    let hasReadme = false;
    let languages = {};
    if (!empty) {
      hasReadme = Boolean(await gh(`/repos/${r.full_name}/readme`, { allow404: true }));
      languages = (await gh(`/repos/${r.full_name}/languages`, { allow404: true })) || {};
    }
    out.push({
      name: r.name,
      fullName: r.full_name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      languages,
      topics: r.topics || [],
      stars: r.stargazers_count,
      forks: r.forks_count,
      fork: r.fork,
      archived: r.archived,
      empty,
      hasReadme,
      license: r.license?.spdx_id ?? null,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      pushedAt: r.pushed_at,
    });
  }

  const snapshot = { user: USER, generatedAt: new Date().toISOString(), source: "github-api", repos: out };
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(snapshot, null, 2) + "\n");
  console.log(`wrote ${out.length} public repos to ${OUT}`);
}

main().catch(async (err) => {
  console.warn(`::warning::repo sync failed (${err.message}); keeping the previous snapshot`);
  try {
    await readFile(OUT, "utf8");
  } catch {
    await mkdir(dirname(OUT), { recursive: true });
    await writeFile(OUT, JSON.stringify({ user: USER, generatedAt: null, source: "empty", repos: [] }, null, 2) + "\n");
  }
  process.exit(0);
});
