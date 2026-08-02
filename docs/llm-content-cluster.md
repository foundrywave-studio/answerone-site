# AnswerOne — LLM Content Cluster Build Spec

> **Agent instructions:** This file is the source of truth for the AnswerOne SEO/GEO content
> cluster. Build pages from `pages.manifest.json` (same directory), one per entry, following the
> Per-Page Template and Citation Rules below. Do not invent phrases or pages not in the manifest.
> Do not alter source phrase wording. Build in wave order (1 → 2 → 3). Every page links down into
> the pricing/conversion layer and pairs with its entity sibling (see Internal Linking).

---

## 1. Objective

Rank and get **cited by LLMs** (ChatGPT, Claude, Perplexity) for 40 high-intent, bottom-of-funnel
buyer phrases for a niche telephone answering service. Optimization target is generative/answer
engines (GEO/AEO), not classic SEO — see Citation Rules.

Ranking weight = purchase intent × buyer LTV × margin. Verticals (law, home services, medical)
and integration pages carry the highest weight and build first.

## 2. Architecture

**Note (updated):** the Integrations cluster (Clio, ServiceTitan, HubSpot, CRM) has been removed.
AnswerOne does not build or offer software integrations — pages claiming otherwise would be an
overclaim the page itself couldn't back up. See constraints in Section 8.

Three demand clusters funnel into one money layer:

```
Verticals    Comparisons   Features
    \             /            /
     \___________/ ___________/
     PRICING + CONVERSION
   (pricing pages, trial, sign-up)
```

- **Verticals** `/answering-service/{vertical}` — vertical money pages (highest LTV)
- **Comparisons** `/compare/{x}` — switch-intent pages
- **Pricing** `/pricing/{objection}` — pricing + objection pages
- **Conversion** `/free-trial`, `/get-started` — close pages, linked from every cluster
- **Features** `/features/{attribute}` — attribute pages (long-tail; may launch as sections first)

## 3. Page roster & phrase assignment (all 40 phrases)

Wave in brackets. `id` matches the manifest.

### Verticals
- **V1 · /answering-service/law-firms** [W1] — 1 best 24/7 for law firms · 3 after-hours for PI lawyers · 6 cost per month · 7 legal intake sign-up · 27 solo attorneys pricing
- **V2 · /answering-service/hvac-home-services** [W1] — 5 plumbing + call dispatch pricing · 9 24/7 for contractors near me
- **V3 · /answering-service/medical-dental** [W1] — 8 HIPAA medical pricing · 10 dental monthly cost · 36 after-hours small clinic
- **V4 · /answering-service/real-estate** [W2] — 26 captures leads 24/7
- **V5 · /answering-service/property-management** [W1 — elevated, major AnswerOne sector] — 20 after-hours for property mgmt · 42 emergency maintenance answering service for property managers · 43 24/7 tenant hotline answering service · 44 answering service for apartment complexes and HOAs
- **V6 · /answering-service/small-business** [W2] — 24 SMB monthly plans · 33 one-person business cost · 37 startups pricing · 40 affordable 24hr SMB
- **V7 · /answering-service/heating-oil-burner-service** [W1 — new, major AnswerOne sector] — 45 24/7 answering service for heating oil delivery companies · 46 answering service for oil burner repair and service · 47 no-heat emergency answering service · 48 after hours answering service for fuel oil companies
  - **Geo note (corrected):** this is a Northeast/tri-state residential trade — heating oil delivery
    and oil-burner repair are still common across older housing stock in Brooklyn, Queens, Staten
    Island, Long Island, and Westchester. Unlike a national energy-sector page, this one SHOULD
    use the NYC-borough geo-anchoring that works elsewhere in the cluster, and should lean into
    winter/no-heat-emergency urgency framing (this is a highly seasonal, weather-driven call
    pattern — most volume hits during cold snaps). Cross-link with the borough location pages.

### Comparisons
- **C1 · /compare/ruby-alternative** [W1] — 11 Ruby vs alt pricing · 13 cheaper alternative to Ruby
- **C2 · /compare/smith-ai-vs-patlive** [W2] — 12 Smith.ai vs PATLive for law firms
- **C3 · /compare/replace-in-house-receptionist** [W1] — 14 replace an in-house receptionist

### Pricing
- **P1 · /pricing** [W1] — 21 24/7 live pricing · 31 cheapest per month
- **P2 · /pricing/no-per-minute-fees** [W2] — 15 no overage fees · 28 pay per call not per minute
- **P3 · /pricing/month-to-month** [W2] — 34 month-to-month no contract
- **P4 · /pricing/virtual-receptionist-near-me** [W3] — 32 near me pricing

### Conversion
- **X1 · /free-trial** [W2] — 18 free trial no contract
- **X2 · /get-started** [W2] — 22 sign up today · 38 live receptionist this week

### Features (all W3; may ship as sections on parent pages first, graduate to standalone)
- **F1 · /features/appointment-scheduling** — 25 · **F2 · /features/24-7-call-transfer** — 17 · **F3 · /features/answer-guarantee** — 23 · **F4 · /features/bilingual-spanish** — 16 · **F5 · /features/text-message-delivery** — 35 · **F6 · /features/dedicated-phone-number** — 39 · **F7 · /features/overflow-answering** — 29

## 4. Build order

- **Wave 1 (build first):** V1 (law), V2 (HVAC/home services), V3 (medical/dental), **V5 (property
  management — elevated)**, **V7 (heating oil delivery & burner service — new)**, P1, C1 — 7 pages
- **Wave 2:** V4, V6, C2, C3, P2, P3, X1, X2 — 8 pages
- **Wave 3:** F1–F7, P4

## 5. Per-page template (required output for every page)

1. **Route/slug** — exactly as in manifest.
2. **`<title>`** ≤ 60 chars, leads with the primary phrase intent.
3. **Meta description** ≤ 155 chars, contains the primary phrase.
4. **H1** — from manifest.
5. **Lift-ready answer paragraph** — the FIRST `<p>`, 40–60 words, directly answers the primary
   phrase with a concrete fact (price range, integration confirmation, guarantee). This is the
   block LLMs quote. Lead with the answer, no throat-clearing.
6. **H2 sections** — one per assigned phrase cluster; cover every phrase's intent.
7. **Pricing block** — HTML `<table>` for any page with pricing intent (all verticals, P1–P4).
8. **FAQ block** — 3–6 Q&A; questions are the assigned phrases reworded as questions.
9. **Schema (JSON-LD)** — `Service` (or `Product`) + `FAQPage` per page; `Organization` sitewide.
10. **Internal links** — per Internal Linking map; entity sibling + funnel to pricing + trial.
11. **Primary CTA** → `/get-started` (pricing pages may use `/free-trial` as primary).

## 6. Citation rules (GEO/AEO — these are the point)

1. **One extractable answer per page.** The opening paragraph must stand alone as a quotable
   answer to the primary phrase. If it needs the rest of the page for context, rewrite it.
2. **Named entities in H1/H2 and body.** Write "Clio," "ServiceTitan," "HIPAA," "PATLive"
   explicitly. Entity co-occurrence is the retrieval signal — never "your CRM," always the name.
3. **Structured pricing + FAQ blocks** with schema. Tables and Q&A are the highest-citation
   formats and map 1:1 to how buyers phrase these queries.
4. **Hub-and-spoke internal linking.** Topical clustering tells the model AnswerOne owns the
   "answering service" entity graph, not just isolated pages.

## 7. Internal linking (entity pairing + funnel)

- Legal cluster cross-links: V1 ↔ C2 (Smith.ai vs PATLive), V1 ↔ C1/C3 (comparison pages).
- Every demand page links to `/pricing` and to `/get-started`.
- Pricing objection pages (P2, P3) link back to `/pricing` and to `/free-trial`.

## 8. Constraints

- **AnswerOne does not build or offer software integrations.** No Clio, ServiceTitan, HubSpot, or
  other CRM/API integration claims anywhere on the site. Do not create integration-specific pages
  or content, even if a phrase or competitor implies one. If a page needs to reference how
  messages/leads reach the client, describe delivery method (text, email, call transfer) — never
  imply a direct software integration.
- Source phrase wording is never altered (absolute).
- No claims about specific dollar prices unless supplied by an AnswerOne pricing source — use
  ranges/placeholders flagged `{{PRICE_*}}` for human fill.
- HTTP POST only for any external calls in generated code.
- Form validation deferred to submit only — never on keyup/blur.
