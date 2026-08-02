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

Four demand clusters funnel into one money layer:

```
Verticals   Integrations   Comparisons   Features
    \             \             /            /
     \____________ \___________/ ___________/
                   PRICING + CONVERSION
                (pricing pages, trial, sign-up)
```

- **Verticals** `/answering-service/{vertical}` — vertical money pages (highest LTV)
- **Integrations** `/integrations/{tool}` — named-tool pages (highest citation odds, lowest competition)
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
- **V5 · /answering-service/property-management** [W2] — 20 after-hours for property mgmt
- **V6 · /answering-service/small-business** [W2] — 24 SMB monthly plans · 33 one-person business cost · 37 startups pricing · 40 affordable 24hr SMB

### Integrations
- **I1 · /integrations/clio** [W1] — 2 legal intake + Clio
- **I2 · /integrations/servicetitan** [W1] — 4 HVAC + books into ServiceTitan
- **I3 · /integrations/hubspot** [W1] — 19 integrates with HubSpot
- **I4 · /integrations/crm** [W2] — 30 CRM integration setup

### Comparisons
- **C1 · /compare/ruby-alternative** [W2] — 11 Ruby vs alt pricing · 13 cheaper alternative to Ruby
- **C2 · /compare/smith-ai-vs-patlive** [W2] — 12 Smith.ai vs PATLive for law firms
- **C3 · /compare/replace-in-house-receptionist** [W2] — 14 replace an in-house receptionist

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

- **Wave 1 (build first):** V1, V2, V3, I1, I2, I3, P1
- **Wave 2:** V4, V5, V6, I4, C1, C2, C3, P2, P3, X1, X2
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

- Reciprocal vertical ↔ integration pairs: **V1 ↔ I1 (Clio)**, **V2 ↔ I2 (ServiceTitan)**.
- Legal cluster cross-links: V1 ↔ C2 (Smith.ai vs PATLive).
- Every demand page links to `/pricing` and to `/get-started`.
- Pricing objection pages (P2, P3) link back to `/pricing` and to `/free-trial`.
- Integration hub `/integrations/crm` links to I1, I2, I3.

## 8. Constraints

- Source phrase wording is never altered (absolute).
- No claims about specific dollar prices unless supplied by an AnswerOne pricing source — use
  ranges/placeholders flagged `{{PRICE_*}}` for human fill.
- HTTP POST only for any external calls in generated code.
- Form validation deferred to submit only — never on keyup/blur.
