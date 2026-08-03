# docs/ — read this before trusting anything in here

**Nothing in this repository is the source of truth for development priorities,
the content plan, or open decisions.** Not this directory, not a CLAUDE.md, not
a commit message, not a code comment.

## Where the source of truth actually lives

The SEO/GEO project plan, the wave rosters, the target phrase lists, the open-items
ledger, and every open decision live in the **SSOT Google Drive folder**, accessed
through the Google Workspace MCP:

```
Drive folder ID: 1U7D-8ks_eQztiOhEz2L4TmI1GvFhDJ1q
```

The PM owns that folder and its naming/versioning SOPs. Read the conventions
document there first — it defines which file is authoritative, how versions are
numbered, and who owns each open item.

## Why there is no local copy

There used to be. It caused real damage twice:

- `docs/seo/llm-content-cluster.md` survived long enough to still specify
  `/integrations/clio`, `/integrations/servicetitan` and `/integrations/hubspot`
  as Wave 1 work — **after** "AnswerOne does not build or offer software
  integrations, no integration claims anywhere" had become the hardest constraint
  in the project. Any session trusting that file would have built the exact pages
  that must never exist.
- `docs/seo/answerone-phase-0.md` carried three "Needs a human decision" items that
  had been resolved for weeks, presenting settled questions as open ones.
- A newer local mirror of the cluster spec drifted from the decision record within
  three days of being created.

A mirror that is right today is a landmine next month, because nothing forces it to
be updated and nothing announces when it goes stale. So there is no mirror. Fetch
from Drive at the start of every wave.

## What this directory is for

Durable technical documentation about *this codebase* — how the MDX content system
is wired, build gotchas, architecture decisions. Things that live and die with the
code and are reviewed alongside it.

If a file here starts describing *what to build next* or *what is still undecided*,
it is in the wrong place. That belongs in Drive.

## Related

- `docs/pages.manifest.json` — the page roster as **built**, a record of what shipped
  and how it is wired. It is a build artifact, not a plan; when it disagrees with
  Drive, Drive wins.
- `scripts/generate-seo-files.mjs` — `sitemap.xml` and `llms.txt` are generated from
  actual routes via the `prebuild` hook. Never hand-edit either file; register new
  routes in that script.
