# Security

## Model

- **Static site only.** No server, database, forms, cookies or analytics. Nothing to log in to and no user data collected.
- **Content-Security-Policy** (meta tag): scripts only from this origin, no inline scripts, network calls only to this origin and `api.github.com`, `object-src 'none'`, `form-action 'none'`. GitHub Pages can't set response headers, so `frame-ancestors`, HSTS and similar remain under GitHub's control.
- **No third-party requests on load.** Fonts are system fonts; there are no CDNs or trackers.
- **Least-privilege CI.** Workflows default to `contents: read`; only the deploy job gets `pages: write` and `id-token: write`. The sync uses the built-in `GITHUB_TOKEN` and reads only public repository metadata.
- **Supply chain.** Exact dependency versions, a weekly `npm audit` plus Dependabot, and pinned major versions of GitHub Actions.
- **Data minimization.** The repo sync writes metadata only (names, dates, languages, topics), never file contents.

## Reporting a vulnerability

Please open a private security advisory on this repository (Security → Advisories → Report a vulnerability) rather than a public issue.
