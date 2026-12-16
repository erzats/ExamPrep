# 12 · Manage retention, cost, and readiness

[Previous](11-enterprise-and-runners.md) · [Final assessment](../assessments/C-final.md)

## Optimize a measured bottleneck

Keep the lesson 10 workflow as the final application. Do not add machinery just because a keyword exists. Start from evidence: queue time, job durations, longest dependency path, cache hit/miss behavior, artifact size/retention, and failed-run frequency. More parallelism may shorten wall time while increasing simultaneous capacity needs; `max-parallel` throttles concurrency rather than reducing total work. Shrinking redundant matrix combinations reduces work. Cancelling obsolete branch runs avoids wasted work. Path filters can reduce work but can also leave required checks pending.

Keep important correctness signals: tests must run on cache misses, artifacts should be the actual tested/built output, and security checks must not be bypassed to improve timing. A fresh dependency store improves download time; it is not an archive of release evidence. Compression choices depend on file types: recompressing already-compressed binaries can waste CPU. Compare measurements before and after optimization rather than claiming a fixed cache speedup for our dependency-free app.

## Manage evidence retention deliberately

The upload step retains `course-report` for three days. Organization/repository limits can constrain per-artifact values; do not assume a workflow can exceed its governing policy. Retaining very large logs/artifacts indefinitely has cost and investigation tradeoffs. Deleting a run removes associated logs/artifacts; disabling a workflow does not mean its evidence is immediately deleted. Artifact attestations and artifact download retention are separate concepts; do not assume one substitutes for the other.

You can locate artifacts and logs through the UI or APIs. After replacing placeholders, these are read-only examples:

```sh
gh api repos/OWNER/REPO/actions/artifacts
gh api repos/OWNER/REPO/actions/runs/RUN_ID/artifacts
gh api repos/OWNER/REPO/actions/permissions/artifact-and-log-retention
gh api orgs/ORG/actions/permissions/artifact-and-log-retention
```

Some settings endpoints require administrative permissions unavailable to a normal workflow token. You must select the correct scope and API permission; adding `actions: write` is not a universal admin grant.

The following are **study examples of mutations**, not commands required by the lab. Run them only when you deliberately intend to change that resource:

```sh
# Change repository retention; requires the appropriate admin authority.
gh api --method PUT repos/OWNER/REPO/actions/permissions/artifact-and-log-retention -F days=7
# Delete one expired/unneeded artifact, not the entire workflow definition.
gh api --method DELETE repos/OWNER/REPO/actions/artifacts/ARTIFACT_ID
# Delete one run and its associated evidence.
gh api --method DELETE repos/OWNER/REPO/actions/runs/RUN_ID
```

Organization retention uses the analogous `orgs/ORG/...` settings endpoint. Retention policy changes generally affect newly created evidence rather than retroactively rewriting every existing expiration. Always check the current endpoint contract and governing enterprise/repository limits. For secrets APIs, submit encrypted values with the current scope's public key; variables and retention settings use different resource APIs.

## Make status visible

Add a workflow badge to your repo README after replacing `OWNER/REPO`:

```markdown
[![Course CI](https://github.com/OWNER/REPO/actions/workflows/course.yml/badge.svg)](https://github.com/OWNER/REPO/actions/workflows/course.yml)
```

The badge points to a workflow file's status and links to its runs. It is a convenient signal, not evidence that every branch, event, or deployment passed. Add `?branch=main` to the badge image URL if you want its displayed status scoped to that branch. Branch protections and required checks are configured separately.

## Readiness lab

Review [EXAM-MAP.md](../EXAM-MAP.md). For each row, mark whether you can explain the behavior and complete its cited practice. Use [Benchmark C](../assessments/C-final.md) closed-book, then the [capstone](../assessments/capstone.md). Score with the separate keys only after recording your answers and changes.

Our study targets are at least 85% overall on the final, at least 75% in **each** domain, and all capstone criteria. A strong overall score can hide an enterprise or custom-action gap. These targets are training choices, not an official pass conversion. If a domain is weak, reread its lessons, do a fresh YAML variation or scenario, then reassess using reasoning rather than memorized answer letters.

After a benchmark, log the missed concept, your mistaken mental model, the corrected rule, the lesson to revisit, and new evidence you can produce. A useful correction is “I assumed a caller env crossed workflow boundaries; I passed an explicit input and observed it,” not “question 12 was B.” Delayed recall is stronger evidence than immediately rereading an answer and recognizing it.

Before booking, recheck the official skills outline, product currency notes, and exam information. This course covers enterprise topics through scenarios, not by pretending a personal-repo lab grants real enterprise administration experience. If possible later, supplement with authorized organization practice, without blocking this study path.

## Closed-book checks

1. Which data would distinguish runner-capacity delay from slow test execution?
2. Can `retention-days: 365` override a governing maximum of 30 days?
3. Why might a 90% overall practice result still call for more study?

Read further: [retention/settings API](https://docs.github.com/en/rest/actions/permissions), [artifact API](https://docs.github.com/en/rest/actions/artifacts), and [billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Remove the practice schedule or disable the workflow when finished; keep any run evidence you still need.

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
