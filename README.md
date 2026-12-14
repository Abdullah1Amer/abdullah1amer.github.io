# abdullah1amer.github.io

The portfolio of **Abdullah Amer**, IT infrastructure & systems engineer, at **https://abdullah1amer.github.io/**

It's a single-page React app with case studies, a project catalog that syncs itself from GitHub, an engineering dashboard of verified metrics, and a recruiter view that filters everything by target role.

## Architecture

```mermaid
flowchart LR
  subgraph GitHub
    API[(GitHub REST API)]
    A[Actions: deploy.yml]
    P[GitHub Pages]
  end
  subgraph Repo
    D[src/data/*.ts<br/>curated content]
    S[scripts/sync-repos.mjs]
    J[public/data/repos.json]
    V[Vite build]
  end
  A -->|daily + on push| S --> API
  S --> J --> V
  D --> V --> P
  P -->|static files| Browser
  Browser -.->|fallback only| API
```

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + TypeScript | Typed content model, component reuse |
| Styling | Tailwind CSS with CSS-variable themes | Dark and light mode from one set of classes |
| Motion | Framer Motion | Respects `prefers-reduced-motion` globally |
| Icons | Lucide | Tree-shaken SVG icons |
| Build | Vite | Fast builds, code-split vendor chunks |
| Data | Build-time GitHub sync | Visitors never hit API rate limits |
| Hosting | GitHub Pages via Actions | Free, HTTPS, no servers to patch |

## Content model

Everything a visitor reads comes from two files:

- `src/data/profile.ts`: summary, expertise, technology matrix (with evidence, not self-ratings), experience, education, certifications, contact links.
- `src/data/projects.ts`: curated projects and case studies, hidden repos, and the topic → category map.

Public repos that aren't listed in `projects.ts` appear in the catalog automatically. They're classified by their GitHub **topics**, so add topics such as `security`, `proxmox`, `automation` or `crm` to a repo to place it in the right category.

## Local development

```bash
npm ci
npm run sync     # optional: refresh public/data/repos.json (set GITHUB_TOKEN for higher limits)
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Automation

| Workflow | Trigger | What it does |
|---|---|---|
| `deploy.yml` | push to `main`, daily 03:17 UTC, manual | Sync repos → type-check → build → deploy to Pages |
| `quality.yml` | PRs, push, weekly | Type-check and build, dependency audit, broken-link check |
| Dependabot | weekly / monthly | npm and Actions updates |

If the GitHub API is down or rate-limited, the sync keeps the last good snapshot and the deploy continues.

See [MAINTENANCE.md](MAINTENANCE.md) for routine updates and [SECURITY.md](SECURITY.md) for the security model.
