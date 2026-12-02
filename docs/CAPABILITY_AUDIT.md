# Capability-accuracy audit — grantcomply.app marketing site

_Audited 2026-12-02 against the app repo (`GrantComply`): `docs/PROJECT_STATE.md` §2–§7, `docs/operations/roadmap.md`, `docs/specs/verticals/public-safety.md`, `lib/verticals/verticals.ts`, `supabase/migrations/20260608170100_verticals_enabled.sql`, `app/(dashboard)/billing/page.tsx`, `app/nonprofit/billing/*`, `app/onboarding/org-actions.ts`, `lib/subscription/get-city-plan.ts`, `.env.example`._

Status key:

- **VERIFIED** — the app ships it, per the evidence file.
- **PARTIAL** — shipped with a material limit the copy does not mention.
- **NOT SHIPPED** — the app does not do this today.
- **FOUNDER-ATTESTED** — the founder's personal track record; only he can verify. Left untouched.
- **UNVERIFIABLE** — a marketing claim with no source in either repo (market size, outcomes, quotes).

Rows marked **fixed** were changed in this pass; the "before → after" list is at the end.

## Home (`/`, `lib/content.ts` → `landing`)

| Claim | Page | Status | Evidence (app repo) | Recommended action |
|---|---|---|---|---|
| "$1,000,000,000+ in federal and foundation grants is open right now" (animated counter) | / | UNVERIFIABLE | none | Founder to confirm the figure and its source, or cite one in the label. |
| Hero: "brings the whole lifecycle into one place — from the first opportunity to an audit-ready closeout" | / | VERIFIED (government) / PARTIAL (nonprofit) | PROJECT_STATE §2a discovery → tracker → active-grant workspaces → closeout; §2b nonprofit post-award is research-award financial management | OK. Nonprofit "closeout" is the NIH-style award closeout, not 2 CFR city closeout. |
| Stat ledger: "2 people can run your whole grants operation", "10× more applications", caption "Outcomes from live city and nonprofit deployments" | / | UNVERIFIABLE | none | These are customer-outcome claims. Founder to confirm they are measured from real deployments, or soften the caption. |
| Problem/persona cards: ARPA closeout, procurement compliance, audit readiness "tracked against 2 CFR Part 200" | / | VERIFIED | §2a active-grant workspace: 2 CFR procurement-compliance LLM, SLFRF closeout tab (roadmap M2, #311) | OK. |
| Persona (nonprofit): "Discover funders, draft proposals, manage relationships" | / | VERIFIED | §2b funder catalog, proposal workspace AI generators, funder CRM | OK. |
| "Coming next … We're onboarding early-access partners now" (Fire & EMS, Police, Hospitals, Universities, Small business) | / | UNVERIFIABLE | `docs/specs/verticals/public-safety.md`: "The vertical waitlist has no signups yet" | Fine as a CTA; founder should be aware the app-side waitlist is empty. |
| Steps: "One feed pulls federal, state, and foundation opportunities and matches them to your jurisdiction, mission, and priorities" | / | PARTIAL | §4.7 federal catalog (Simpler/Grants.gov); state programs are **Texas-only** (§7); foundations are **Texas 990-PF only** (§4.5) | Acceptable as a cross-vertical summary. Consider "Texas state programs today" if a non-Texas lead asks. |
| Steps: "reads the NOFO, surfaces compliance requirements and eligibility risks upfront, and drafts alongside your team" | / | VERIFIED | §4.2 structured roadmaps, NOFO fetch/upload, AI drafts; §4.3 verdicts | OK. |
| Steps: "Procurement, drawdowns, expenditures, and deadlines tracked in one workspace" | / | VERIFIED | §2a active-grant workspace tabs (drawdowns, procurement, expenditure ledger, closeout) | OK. |
| Social proof quotes ("County Judge, Central Texas"; "Executive Director, Regional Community Nonprofit") and the four rotating `testimonials` | /, /government, /nonprofit | UNVERIFIABLE | none | Pre-existing, un-attributed. Founder to confirm each is a real, consented quote. |
| Founder stats: "$100M+ in federal grants managed", "25+ municipalities served", "$30M in funding preserved" | /, /about | FOUNDER-ATTESTED | none (personal history) | Left as-is per brief. |
| Roadmap: "Now: Government, Nonprofit" | coming-vertical pages | VERIFIED | `verticals_enabled` seed: government + nonprofit `enabled=true` | OK. |
| Roadmap: "Next (2026): Healthcare, Public Safety" | coming-vertical pages | NOT SHIPPED / stale date | hospital `enabled=false, waitlist=true`, "Planned only. No routes, no schema" (§2); 2026 ends in 29 days | **Fixed:** heading → "Next", items → "Public Safety (early access)", "Healthcare". |
| Roadmap: "2027 & Beyond: Education, Small Business" | coming-vertical pages | UNVERIFIABLE | roadmap.md has no dated commitment for either | Left; no date has passed. |

## Verticals grid / status badges (`VERTICALS`)

| Claim | Page | Status | Evidence | Recommended action |
|---|---|---|---|---|
| Government — "Live & Proven" | footer, grid | VERIFIED | §2 "Live in production" | OK. |
| Nonprofit — "Live & Proven" | footer, grid | VERIFIED | §2 "Built, functional, and live on prod" | OK. |
| Healthcare — "Coming Q4 2026" | grid, /healthcare, metadata | NOT SHIPPED / unmeetable date | hospital: disabled, waitlist, no routes, no schema; not on roadmap.md at all | **Fixed:** → "Coming soon" (no date). Founder to set a real date if he wants one. |
| Public Safety — "Coming Q4 2026" | grid, /public-safety, metadata | PARTIAL | Discovery "Public safety" lens (#359), Home "Fire & police grant windows" card (#356), program registry (#355) are live **for government users**; fire/police onboarding tiles not enabled (`verticals_enabled` false; roadmap M4 last item open) | **Fixed:** → "Early access"; copy says discovery is live for government customers and dedicated onboarding is coming soon. |
| Education — "Coming Q1 2027", "Early access for 15 universities" | grid, /education, metadata | UNVERIFIABLE | university: planned only; spec rates reuse "Low" | Left (date not passed). Flag: Q1 2027 starts in 4 weeks with nothing built; founder should decide whether to keep the date. |
| Small Business — "Coming Q1 2027", "Early access for 50 small businesses" | grid, /small-business, metadata | UNVERIFIABLE | small_business: planned only; spec rates reuse "Low" | Same as Education. |

## Government page (`/government`)

| Claim | Page | Status | Evidence | Recommended action |
|---|---|---|---|---|
| "unifies discovery → application tracking → post-award workspaces → compliance → funding intelligence" | /government | VERIFIED | §2a (all five areas "fully built") | OK. |
| Discover: "Unified view … across federal, state, and local sources" | /government | PARTIAL → NOT SHIPPED for "local" | §4.7 federal catalog; `lib/funding-sources/state-programs.ts` Texas-only; no local/municipal source exists | **Fixed:** → "federal and state sources". Remaining caveat: state registry is Texas-only (§7). |
| Apply: "Structured application process … compliance risks … AI-assisted drafting. Eligibility assessment before the deadline" | /government | VERIFIED | §4.2 staged tracker, structured roadmaps, drafts; §4.3 verdicts | OK. |
| Manage: "procurement, expenditures, compliance milestones, and closeout readiness" | /government | VERIFIED | §2a active-grant workspace | OK. |
| Capability "Discovery — Unified opportunity identification, intelligent matching" | /government | VERIFIED | §4.1 verdict-tiered ranking, match % | OK. |
| Capability "Application Tracker — Staged workflow, requirement assessment, drafting tools" | /government | VERIFIED | §4.2 | OK. |
| Capability "Post-Award Management — Procurement, drawdowns, expenditure tracking" | /government | VERIFIED | §2a | OK. |
| Capability "Compliance — Deadline tracking, requirement verification, audit readiness" | /government | VERIFIED | §2a closeout tab, roadmap M2 reporting calendar | OK. |
| Capability "Funding Analysis — Opportunity assessment, eligibility evaluation" | /government | VERIFIED | §4.3 verdicts + structured eligibility extraction | OK. |
| Capability "Team & Billing — Role-based access, department management, usage controls" | /government | VERIFIED | §4.8 four workspace roles incl. `department_head`; seat enforcement per plan (`get-city-plan.ts`) | OK. |
| Screenshots (4) | /government | UNVERIFIABLE | PNGs present in `public/screenshots/`; not checked against current UI | Refresh after the M3 design pass. |
| Pricing: Trial "Free / 30 days / Full access" | /government, /pricing | VERIFIED | billing page FAQ: "Full access to all features for 30 days. No credit card required" (trial has Starter limits under the hood: 3 active grants, MID model) | OK (matches the app's own wording). |
| Pricing: Starter "$4,800/year … small cities (<100K population). Basic discovery + tracker" | /government, /pricing | VERIFIED price / UNVERIFIABLE segmentation | billing page: "$400/month, Billed annually at $4,800"; app describes it as "1–3 active grants or loans", no population rule exists | Price OK. Consider aligning the descriptor to "up to 3 active grants" (the limit the app enforces). Not changed. |
| Pricing: Professional "$14,400/year … Advanced compliance, team management" | /government, /pricing | VERIFIED | billing page: "$1,200/month, Billed annually at $14,400"; unlimited active grants, project eligibility checking, 10 seats | OK. |
| Pricing: Enterprise "Custom … Advanced integrations, dedicated support" | /government, /pricing | VERIFIED | billing page: "Starting at $30,000/year", SSO/SAML integration, multi-jurisdiction, dedicated onboarding, founder support channel | OK. The app shows a "Starting at $30,000/year" floor the landing omits — founder's call whether to publish it. |

## Nonprofit page (`/nonprofit`)

| Claim | Page | Status | Evidence | Recommended action |
|---|---|---|---|---|
| Hero: "discovery (federal opportunities + private foundations) → proposal pipeline (kanban, checklists, staged workflow) → AI-assisted drafting (LOIs, narratives, logic models, budgets) → funder relationship tracking" | /nonprofit | VERIFIED | §2b nonprofit discovery, proposals pipeline, proposal workspace generators (LOI, narrative, logic model, program budget), funder CRM | OK. |
| "without hiring a $80K consultant" / anchor "Nonprofit grant consultants run $80K+ a year" | /nonprofit, /pricing | UNVERIFIABLE | none | Marketing anchor; founder to confirm source. |
| Discover: "Central view of funding opportunities—federal and private. Intelligent matching" | /nonprofit | PARTIAL | §4.5: funder catalog is **Texas-only, 990-PF-only** (8,312 funders); federal is national | Now disclosed in the roadmap callout (fixed below). |
| Assess: "Two-part evaluation … yes/no/maybe on both. Gap analysis" | /nonprofit | VERIFIED | §4.3 dual-axis fit (strong/possible/broad) + eligibility (eligible / with gaps / ineligible as-is + path) | OK. |
| Draft: "LOIs, program narratives, logic models, and budget narratives grounded in real funding requirements and your organization profile" | /nonprofit | VERIFIED | §2b proposal workspace AI artifact generators | OK. |
| Track: pipeline visibility, funder relationship tracking, outcomes reporting | /nonprofit | VERIFIED | §2b proposals (4 lanes + archive), `funder_relationships`/`funder_interactions`, `funder_reports` | OK. |
| Capability "Organization Profiles — Mission, programs, readiness, team capacity" | /nonprofit | VERIFIED | §2b organizations tenant + readiness fields | OK. |
| Capability "Eligibility Assessment — Two-axis evaluation, gap analysis" | /nonprofit | VERIFIED | §4.3 | OK. |
| Capability "Proposal Pipeline — Kanban view, requirement checklists, 4 active stages" | /nonprofit | VERIFIED | §4.4 (kanban is select-driven, not drag-and-drop) | OK. |
| Capability "Funder CRM — Relationship tracking, contact management, interaction log" | /nonprofit | VERIFIED | §4.5 | OK (no follow-up reminder dates yet). |
| Capability "Outcomes Reporting — Proposal tracking, awards, follow-up visibility" | /nonprofit | VERIFIED | §2b reports + `/nonprofit/awards` | OK. |
| Capability "Team Management — Email invites, role-based access, permissions" | /nonprofit | VERIFIED | §2b `org_members` admin/member, `org_invites` | OK. |
| Roadmap callout: "Enhanced private foundation matching coming Q3 2026" | /nonprofit | stale (date passed) / already shipped | §4.5 evidence-based matching on documented giving (#195); roadmap.md "Later: National 990-PF funder coverage beyond Texas" | **Fixed:** now states matching runs on 990-PF giving data (8,000+ Texas foundations) and that national coverage is next. |
| Pricing: "Free / $0 / early access / Full feature access … Upgrade to Premium anytime" | /nonprofit, /pricing | NOT SHIPPED as described | `org-actions.ts:131` sets `trial_ends_at = now + 30 days`; `lib/nonprofit/plan.ts` gates expired orgs to `/nonprofit/billing`; no permanent free plan | **Fixed:** → "Trial / Free / 30 days / Full access for your whole team for 30 days. No credit card required." |
| Pricing: "Premium — $999/year or $99/month" | /nonprofit, /pricing | VERIFIED (price) / landing-only name | `billing-buttons.tsx` "$999 / year", "$99 / month"; `.env.example` calls the tier "GrantComply Nonprofit"; the word "Premium" does not appear in the app | Prices OK. "Premium" is a marketing name only; consider surfacing it in the app's billing page or dropping it. Not changed. |
| Pricing: Premium "Team management, advanced reporting, and integration capabilities" | /nonprofit, /pricing | NOT SHIPPED ("integration capabilities"); team/reports are in the trial too | no nonprofit integrations exist (§2b, §4.9) | **Fixed:** → "Keeps your team's full access after the trial — funder discovery, proposals, funder CRM, reports, and members." |
| Annual note "2 months free" | /nonprofit, /pricing | VERIFIED (approx.) | $99 × 12 = $1,188 vs $999 → $189 saved ≈ 1.9 months | OK as rounding. |
| Screenshots (4) | /nonprofit | UNVERIFIABLE | PNGs present; alt text mentions "collaboration" in the proposal workspace, which is not a feature | Refresh after the M3 pass; consider rewording that alt. |

## Pricing page (`/pricing`)

| Claim | Page | Status | Evidence | Recommended action |
|---|---|---|---|---|
| "Start free or with a 30-day trial. No credit card required." | /pricing (hero + metadata) | stale wording | both verticals are a 30-day no-card trial | **Fixed:** → "Start with a free 30-day trial. No credit card required." |
| "Cities hire $50K–$200K consultants for a single ARPA closeout" | /pricing | UNVERIFIABLE | none | Founder to confirm. |
| Cross note "Nonprofit pricing starts free, with Premium at …" | /pricing | stale wording | see nonprofit trial above | **Fixed:** → "starts with a free 30-day trial, then Premium at $99/month or $999/year". |
| Cross note "Government pricing starts at $4,800/year" | /pricing | VERIFIED | billing page | OK. |
| "Coming soon, as Enterprise + custom pricing" (Healthcare, Public Safety, Education, Small Business) | /pricing | UNVERIFIABLE | no pricing exists for unbuilt verticals; spec open question #1 asks whether department users are covered by the city plan | Leave; founder decision. |

## Coming-vertical pages

| Claim | Page | Status | Evidence | Recommended action |
|---|---|---|---|---|
| Healthcare "Live: Q4 2026", "Early access cohort of 10 health systems", "steep discount during development" | /healthcare | NOT SHIPPED / unmeetable date | hospital planned only | **Fixed:** status box → "In development" (label "Live" → "Status"); eyebrow → "Coming soon". Cohort/discount claims left (founder offers). |
| Public safety "Coming Q4 2026. Early access for 25 public safety agencies." | /public-safety | PARTIAL | lens + windows card live for government users; onboarding tiles pending Jonathan's go-ahead (roadmap M4) | **Fixed:** eyebrow "Early access"; hero body says discovery is live for government customers, dedicated onboarding coming soon; status box "Early access now". |
| Education / Small business "Coming Q1 2027" | /education, /small-business | UNVERIFIABLE | planned only | Left; flagged above. |

## About / Security / other

| Claim | Page | Status | Evidence | Recommended action |
|---|---|---|---|---|
| Bio: "$100M+ in federal infrastructure portfolios across 25+ Texas municipalities", "preserved $30M in ARPA funding", "cities spent six people-years" | /about | FOUNDER-ATTESTED | personal history | Left per brief. |
| "Every feature is built from lived experience" | /about | UNVERIFIABLE | — | Marketing; leave. |
| "Complete data isolation … enforced by the database itself (RLS)" | /security | VERIFIED | §3.2 tenant RLS (`current_city_id()` / `current_org_id()`) | OK. |
| "AES-256 encryption at rest. TLS 1.3 in transit." / "SOC 2 Type 2 … AWS via Supabase" | /security | UNVERIFIABLE (vendor claims) | Supabase/AWS platform attributes, not in repo | Keep a link to Supabase's compliance page handy for procurement reviews. |
| "Organization email domains verified. All other accounts manually reviewed." | /security | PARTIAL | government claim flow: gov-email auto-join vs platform-admin review (CLAUDE.md admin matrix); **nonprofit onboarding is self-serve with no manual review** (§2 `org-actions.ts`) | Reword to scope the manual review to government jurisdictions. Not changed (security copy — founder's call). |
| "Even GrantComply staff cannot access your data without explicit audit logging" | /security | UNVERIFIABLE | service-role access exists for crons/admin; no staff-access audit log is documented in PROJECT_STATE | Founder to confirm or soften. |
| "There is no configuration error or bug that could expose your data to another organization" | /security | overclaim | `SECURITY_REVIEW_2026-07.md` tracks open items (e.g. #180) | Recommend softening to "designed so that…". Not changed (security/legal copy). |
| Repo README: "Next.js 15", fonts "Inter + Instrument Serif", `api/early-access/` | README.md | stale dev docs | `package.json` next ^16.2.9; `app/layout.tsx` uses Fraunces + IBM Plex; route is `api/contact-sales` | Update README (out of scope for marketing copy; not changed). |

## Count by status (69 rows, counting each claim once)

| Status | Count |
|---|---|
| VERIFIED | 35 |
| PARTIAL | 6 |
| NOT SHIPPED / stale date / overclaim (8 fixed in this pass; the security overclaim and the README are left for the founder) | 10 |
| FOUNDER-ATTESTED | 2 |
| UNVERIFIABLE | 16 |

## Content changes made in this pass (before → after)

1. `VERTICALS` Healthcare badge: "Coming Q4 2026" → "Coming soon".
2. `VERTICALS` Public Safety badge: "Coming Q4 2026" → "Early access".
3. Roadmap column: "Next (2026): Healthcare, Public Safety" → "Next: Public Safety (early access), Healthcare".
4. Government Discover step: "across federal, state, and local sources" → "across federal and state sources".
5. Nonprofit roadmap callout: "…Enhanced private foundation matching coming Q3 2026." → "Funder matching is grounded in documented giving from IRS 990-PF filings — more than 8,000 Texas private foundations today. National coverage is next on the roadmap."
6. Nonprofit tier 1: "Free / $0 / early access / Full feature access for nonprofit teams getting started. Upgrade to Premium anytime." → "Trial / Free / 30 days / Full access for your whole team for 30 days. No credit card required. Upgrade to Premium anytime."
7. Nonprofit Premium description: "Team management, advanced reporting, and integration capabilities." → "Keeps your team's full access after the trial — funder discovery, proposals, funder CRM, reports, and members."
8. Nonprofit page pricing heading: "Free to start" → "Free for 30 days".
9. Healthcare page: eyebrow "Coming Q4 2026" → "Coming soon"; status box label "Live" → "Status", value "Q4 2026" → "In development"; metadata "Coming Q4 2026." → "Coming soon."
10. Public safety page: eyebrow "Coming Q4 2026" → "Early access"; hero body "Coming Q4 2026. Early access for 25 public safety agencies." → "Early access is open now: fire and police grant discovery is live for GrantComply government customers. Dedicated department onboarding is coming soon. Early access for 25 public safety agencies."; status box "Q4 2026" → "Early access now"; metadata "Coming Q4 2026. Early access for 25 agencies." → "Early access now for GrantComply government customers."
11. Pricing hero/metadata: "Start free or with a 30-day trial." → "Start with a free 30-day trial."
12. Pricing cross note: "Nonprofit pricing starts free, with Premium at $99/month or $999/year." → "Nonprofit pricing starts with a free 30-day trial, then Premium at $99/month or $999/year."

No prices were changed. One tier label changed to match the product: the nonprofit entry tier reads "Trial" instead of "Free" (the app grants a 30-day trial, not a free plan). No testimonials, customers or case studies were added or removed. The Leadsy tag and Vercel Analytics were not touched.

## Technical audit (2026-12-02)

Method: `npm run build` (Next 16.2.9, Turbopack) → `npm start` on port 3100 → Playwright 1.60 with the preinstalled Chromium (`/opt/pw-browsers/chromium-1243`). Routes `/`, `/government`, `/nonprofit`, `/pricing` at 1280×844 and 390×844, full-page screenshots in `docs/audit-screens/` (8 PNGs).

| Check | Result |
|---|---|
| `npm ci` | OK (61 packages; `npm audit` reports 7 advisories in dev/transitive deps — not addressed here) |
| `npm run lint` (`tsc --noEmit`) | OK, before and after the content changes |
| `npm run build` | OK, 20 static routes + `/api/contact-sales` dynamic; no font/network issue in this environment |
| HTTP status, all 8 page loads | 200 |
| Horizontal overflow at 390px | none on any route (`scrollWidth − clientWidth = 0`; no element extends past the viewport) |
| Images without `alt` | none (`/` 2 imgs, `/government` 4, `/nonprofit` 4, `/pricing` 0) |
| Duplicate `<h1>` | none — exactly one per route |
| `<title>` / canonical / description | present on every route |
| `/sitemap.xml` | 200, `application/xml`, 13 URLs |
| `/robots.txt` | 200, `text/plain`, allows `/`, points at the sitemap |
| Browser console | Two errors on every route, both environment-only: `/_vercel/insights/script.js` 404 (Vercel Analytics script is only served on Vercel) and `https://r2.leadsy.ai/tag.js` blocked by the sandbox egress proxy. Nothing from the site's own code. |

Notes for follow-up (not changed):

- `README.md` still says Next.js 15 / Inter + Instrument Serif / `api/early-access`; the code is Next 16 / Fraunces + IBM Plex / `api/contact-sales`.
- `ScreenshotCarousel` renders `aria-hidden` slides that still contain real `<img>` elements; fine for a11y but the carousel is purely client-side, so the images are invisible to crawlers until hydration.
- Coming-vertical pages (`/healthcare`, `/education`, `/public-safety`, `/small-business`) were not screenshotted (brief limited the run to four routes / under 12 files).
