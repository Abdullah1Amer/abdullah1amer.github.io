# Maintenance guide

## Routine updates

| Task | Where | Notes |
|---|---|---|
| Add LinkedIn, email or CV | `src/data/profile.ts` → `linkedin`, `email`, `cv` | Empty values hide the buttons. Put a CV PDF in `public/` and set `cv: "/cv.pdf"`. |
| Add a certification | `profile.ts` → `certifications` | Include the issuer's verification URL. Only list earned certifications. |
| Add a case study | `src/data/projects.ts` | Copy an existing entry. Leave `results` empty unless the outcome is measured. |
| Feature a public repo | `projects.ts` | Add an entry with `repo: "<name>"`, `featured: true`. Live dates, stars and docs status merge in automatically. |
| Hide a repo | `projects.ts` → `HIDDEN_REPOS` | |
| Re-categorize an uncurated repo | Add GitHub topics to the repo | Mapping in `TOPIC_CATEGORIES` |
| Update the timeline | `profile.ts` → `experience` | Show dates only when they're confirmed. |

Every push to `main` redeploys. The daily schedule picks up new public repos with no commit needed.

## Content rules

1. No invented metrics, titles, employers or certifications.
2. Client work has no hostnames, internal IPs, credentials, screenshots of internal systems or client data.
3. Work whose code isn't public is marked `visibility: "private"` and shown as a write-up.
4. Collaborative work carries a `credit` line.

## Checks before a release

- `npm run build` passes locally.
- Lighthouse in Chrome DevTools: Performance, Accessibility, Best Practices and SEO should stay at 90 or above.
- Test with keyboard only: Tab through the nav, `Ctrl K` / `/` for the palette, `Esc` to close dialogs.
- Turn on "reduce motion" in the OS and confirm animations stop.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Deploy job fails with "Pages not enabled" | Settings → Pages → Source: **GitHub Actions** |
| Catalog shows a yellow "live data" warning | The snapshot failed to load and the GitHub API was rate-limited. Re-run the deploy workflow. |
| New repo not appearing | Check it's public, not empty, not a fork and not in `HIDDEN_REPOS`; then run the deploy workflow manually. |
