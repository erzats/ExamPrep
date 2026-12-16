# Coverage and practice map

Aligned to the [official GH-200 outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200), skills dated January 2026, checked 2026-12-16. This is a study map, not a claim that every exam form has these exact questions. W/C/A/E/S correspond to final-benchmark tags.

| Domain | Published weight | Lessons | Final questions |
| --- | --- | --- | --- |
| W · Author and manage workflows | 20–25% | 01–08, 10 | 01–10 |
| C · Consume and troubleshoot workflows | 15–20% | 03, 06–08 | 11–17 |
| A · Author and maintain actions | 15–20% | 09, 10 | 18–24 |
| E · Manage GitHub Actions for the enterprise | 20–25% | 08, 11, 12 | 25–34 |
| S · Secure and optimize automation | 10–15% | 06, 10–12 | 35–40 |

Use this finer checklist to prevent a strong YAML score from hiding gaps. Each practice has runnable evidence or a stated scenario alternative.

| Course capability | Learn and practice | Evidence |
| --- | --- | --- |
| Event/ref/path reasoning; manual/external/scheduled invocation | 03; A05–07; C01–02, C10 | Trigger prediction table |
| Jobs, steps, dependencies, conditions, runner selection | 01–05; capstone 1–3 | Runs plus dependency explanation |
| YAML basics, editor support, anchors/aliases, merge-key recognition | 01, 08; B16, C15 | Optional anchor run; support caveat |
| Contexts, typed inputs, evaluation timing, environment files | 04, 08; A08–11; C03, C08–09 | Output route and conditional run |
| Summaries, status badges, artifacts, output transport | 04–05, 12; B01–03; capstone 2 | Download and inspect report |
| Matrix expansion, exclusions/inclusions, failure controls, cache behavior | 06; B04–07; C05, C39 | Enumerated variants and miss-safe install |
| Services, container networking, health diagnostics | 07; B08; C06, C17 | SQL smoke test and deliberate fault |
| Logs, artifacts, API/CLI retrieval, targeted reruns, disable/delete distinction | 07, 12; B09–11; C11–13, C16 | Run/job evidence and revision explanation |
| Templates, private access, reusable contracts and outputs | 08, 11; B12–16; capstone 1 | Paired workflow run and access scenario |
| Composite/JavaScript/Docker implementation and failure diagnosis | 09; C18–22; capstone 6 | Supplied actions execute or traced contract |
| Public/private distribution, Marketplace, release maintenance, immutability | 09–10; C23–24 | Release-design scenario; no publication needed |
| Action policies, sharing restrictions, approval responsibilities | 10–11; C25–26 | Enterprise recommendation |
| Hosted/self-hosted images, tools, groups, labels, scaling, troubleshooting | 06, 11; C27–29, C34 | Runner-selection scenario |
| Network routes, IP restrictions, destination authorization | 11; C33; capstone 5 | Independent network/identity checks |
| Scoped secrets/variables and API management | 04, 08, 11–12; C30–32 | Scope and encryption reasoning |
| Token lifecycle/scope, injection defenses, trusted actions/pins | 10; C35–36; capstone 4, 6 | Secure YAML and trust-boundary explanation |
| Environment approval, OIDC federation, provenance verification | 10; C02, C37–38 | Protected simulation and provider scenario |
| Retention APIs and cost/performance choices | 06, 12; C39–40 | Read-only inspection; optimization rationale |

Personal-repo execution covers the core workflows and all three supplied action types on hosted Linux. Cloud trust, enterprise policy, runner fleets/private networking, Marketplace publishing, and organization administration use scenarios; no paid service or privileged organization is required. Environment protections and optional attestations depend on repo visibility/plan. Source-specific platform changes are noted in [SOURCES.md](SOURCES.md).
