# CLAUDE.md — answerone-site

AnswerOne (answerone.net). Next.js static export (`output: 'export'`) on
Cloudflare Pages, `pages_build_output_dir = "out"`. Forms go through
`functions/api/contact.js`.

## The SSOT owns content decisions, not this repo
Redirect maps, silo definitions and the content roster live in the **PM-owned
SSOT Drive folder**, not here. Commit `f851754` deleted `docs/seo/*` as
"pre-consolidation artifacts superseded by the SSOT Drive folder, flagged by
PM". The tracked risk for repo copies drifting is **W1-D02**.

Keep this file to *technical* facts about the repo. Anything that restates
SSOT content becomes the stale mirror W1-D02 is about.

Load the `answerone-standard` skill (`.agent/skills/`) before any
implementation plan, and use Planning Mode for new pages
(`.agent/rules/GEMINI.md`).

## Gotchas

- **`/services` and `/Services` are different live URLs.** `/services` is a
  real page; `/Services` is a legacy path redirecting to `/capabilities`. Any
  redirect lookup must stay **case-sensitive** — lowercasing during
  normalization makes the real services page unreachable. This already broke
  once: `/Services` pointed at `/services` and was corrected to
  `/capabilities` (see the comment in `public/_redirects`).
- **`resources/sitemap-logic.md` does not exist and never has** — no branch,
  no commit, ever. The `answerone-standard` skill names it as "the master map
  of all 301 redirects and current silos", so the skill points at a phantom
  path. Its sibling `resources/brand-voice.txt` is real. Don't burn time
  looking for it; ask the PM which document actually governs.
- **The skill's declared silos contradict production.** It names
  `/locations`, `/industries`, `/our-way`, `/human-vs-ai`; live, `/industries`
  is a 301 *source* (→ `/industry`) and `/our-way` 404s (the page is
  `/the-answerone-way`). Confirm before acting on either.
- **Legacy redirects in `public/_redirects` are matched literally**, before
  Pages normalizes trailing slashes — so `/medical` redirects and `/medical/`
  hard-404s. 12 of 13 legacy paths fail this way (2026-08-04, unfixed). The
  fix is to normalize the path *then* look up the map, which means owning it
  in a `functions/_middleware.ts` rather than `_redirects`.
- **`f851754` never reached `main`.** Anyone branching off `main` still picks
  up `docs/seo/llm-content-cluster.md`, which opens with "This file is the
  source of truth" and specifies `/integrations/*` pages that must never
  exist (AnswerOne offers no integrations). Porting that deletion to `main`
  is worth doing before it misleads another session.
- `netlify.toml` is stale — it publishes `.next` while the live config
  publishes `out`. Dead config from a previous host.
