# Benchmark C — answer explanations

Open only after recording your responses. One point per correct answer.


## 01 · C

**Yes, because both the target branch and path match.**

PR branches filters evaluate the target branch. Both filters match this event.

Review: [lesson 03](../lessons/03-events.md). Domain: Author/manage workflows.

## 02 · C

**Set the job's environment to the selected value.**

Selecting an environment input supplies data. A job must reference an environment to use its protections and scoped configuration.

Review: [lesson 03](../lessons/03-events.md). Domain: Author/manage workflows.

## 03 · C

**Append a named value to GITHUB_ENV or expose a step output and consume it explicitly.**

Environment files and outputs persist specific data across step boundaries. A plain process export does not configure future steps.

Review: [lesson 04](../lessons/04-contexts-and-data.md). Domain: Author/manage workflows.

## 04 · D

**`${{ always() }}` with the relevant needs declared.**

always() allows evaluation even on failures and cancellation. If cancellation should suppress work, choose a different condition such as !cancelled().

Review: [lesson 05](../lessons/05-jobs-and-artifacts.md). Domain: Author/manage workflows.

## 05 · A

**5**

The four base combinations cannot absorb an include that would replace the original os with macos, so it adds a fifth combination.

Review: [lesson 06](../lessons/06-matrices-and-caching.md). Domain: Author/manage workflows.

## 06 · C

**postgres:5432 on the shared container network.**

Service names resolve on the shared Docker network. localhost inside the job container refers to that container itself.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Author/manage workflows.

## 07 · C

**GH200/app/dist/report.json**

Run defaults affect shell steps; action path inputs are interpreted by the action relative to its workspace conventions.

Review: [lesson 05](../lessons/05-jobs-and-artifacts.md). Domain: Author/manage workflows.

## 08 · D

**Define on.workflow_call.outputs with a value referencing that job output.**

The workflow output contract maps job outputs to caller-visible names. Internal job outputs alone are not a reusable workflow output API.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Author/manage workflows.

## 09 · A

**A type-contract error; pass the correct input type.**

Reusable input types must match the declared boolean/number/string contract.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Author/manage workflows.

## 10 · B

**The required check can stay pending and block merging.**

Skipping the entire workflow by filtering is different from a completed job result. Design required-check triggering to account for all PRs it governs.

Review: [lesson 03](../lessons/03-events.md). Domain: Author/manage workflows.

## 11 · C

**Check enabled state, default-branch presence, cron interpretation, and possible scheduling delay.**

The trigger layer determines whether a run is created. Schedules require the default-branch workflow and are not exact timers.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 12 · C

**That variant's setup and failing-step logs, compared with a successful variant.**

Variant-specific logs isolate OS/runtime differences; the aggregate failure badge loses that detail.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 13 · D

**gh run download 123 --name course-report**

gh run download retrieves run artifacts. Workflow disabling and secret commands manage different resources.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 14 · A

**An organization workflow template.**

Templates scaffold independent copies. Choose a reusable workflow instead when consumers should invoke shared executable logic.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Consume/troubleshoot.

## 15 · B

**No; dependencies still require needs.**

YAML reuse does not change execution semantics. An aliased mapping copies configuration; needs still defines the graph.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Consume/troubleshoot.

## 16 · A

**Select the specific failed job or failed jobs using run UI/CLI facilities.**

Targeted reruns reduce work and preserve the original revision context. Source fixes instead need a run for the fixed revision.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 17 · B

**Service image configuration, health-check diagnostics, credentials, and container startup logs.**

Investigate the first failing layer. Service initialization errors precede and can prevent application tests.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 18 · C

**An explicit shell for the run step.**

Composite action run steps declare shell. Actions have action metadata, not workflow triggers.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 19 · D

**The runtime used to execute the action's JavaScript entrypoint.**

The action runtime is separate from installing a toolchain for the consuming application.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 20 · B

**The runtime dependency code, for example in a committed bundle or shipped dependencies.**

Actions must ship what their entrypoints execute. A caller app install does not guarantee dependencies for a separate action implementation.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 21 · C

**As its first positional parameter, $1.**

Metadata args are passed to the container entrypoint. The provided implementation uses a quoted positional parameter and validates it.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 22 · D

**The output value is not produced merely by declaring metadata.**

The implementation must emit the output; composite metadata additionally maps internal step outputs to action outputs.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 23 · D

**A new major version with migration guidance.**

Semantic versioning communicates contract changes. Immutable release tags cannot be repointed; moving aliases are separate convenience references.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 24 · A

**A public action repository with root metadata, documented code, and a release meeting Marketplace requirements.**

Marketplace distributes actions through eligible public repositories and releases. Reusable workflows are not published there as actions.

Review: [lesson 09](../lessons/09-custom-actions.md). Domain: Author/maintain actions.

## 25 · B

**The enforced enterprise restriction still applies.**

A lower-level setting cannot loosen an enforced higher-level restriction.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 26 · D

**The source repo's sharing/access setting and the caller's allowed-use policy.**

Accessibility of the private source and allowed use in the consumer are independent requirements.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 27 · B

**No, all requested labels must match.**

Label selection is conjunctive. The missing capability label prevents assignment even if the runner is idle.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 28 · D

**Control which repositories/workflows can use a pool of runners.**

Groups govern access to runner pools; labels describe selection/capabilities.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 29 · D

**Runner online/service state, group access, labels, capacity, and connectivity.**

No test code has run yet. Assignment and runner availability are the first relevant layer.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 30 · A

**In environment secrets for production, with protections configured.**

Environment-scoped secrets align availability with the protected job. Repo or org secrets would have a broader exposure scope.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 31 · B

**An organization variable scoped to the appropriate repositories.**

Variables hold non-sensitive configuration; organization access policies determine which repos receive it.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 32 · A

**Client-side encryption with the appropriate scope's public key and an authorized request.**

Secrets endpoints accept encrypted values and key identity; they do not expose stored plaintext for retrieval.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 33 · B

**A network route/private connectivity and application authorization.**

Origin filtering is not routing, DNS, TLS setup, or authorization. Design the full network and identity path.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 34 · B

**Inspect image inventories/release notes and setup logs, then install or pin supported tool/image choices deliberately.**

Hosted latest labels and preinstalled versions evolve. Explicit supported setup choices reduce accidental coupling to an image snapshot.

Review: [lesson 11](../lessons/11-enterprise-and-runners.md). Domain: Enterprise.

## 35 · C

**Grant contents: read and avoid unrelated write permissions.**

Least privilege limits impact. GITHUB_TOKEN is short-lived and separately scoped from a user PAT.

Review: [lesson 10](../lessons/10-security-and-delivery.md). Domain: Security/optimization.

## 36 · D

**Untrusted text can become shell program syntax during interpolation.**

Map the value into an environment variable, quote it, validate command inputs, and avoid eval. Do not turn attacker text into source code.

Review: [lesson 10](../lessons/10-security-and-delivery.md). Domain: Security/optimization.

## 37 · B

**Workflow permission to request an ID token plus correctly constrained provider trust and cloud-role authorization.**

The token asserts identity; the provider validates issuer/audience/subject and authorizes a role. Workflow permission alone grants no cloud role.

Review: [lesson 10](../lessons/10-security-and-delivery.md). Domain: Security/optimization.

## 38 · D

**A binding between the artifact digest and claimed build/workflow identity.**

Provenance is evidence of origin/process identity. It is not a complete correctness or authorization guarantee.

Review: [lesson 10](../lessons/10-security-and-delivery.md). Domain: Security/optimization.

## 39 · C

**Allow a normal dependency install/regeneration path; cache should optimize, not be mandatory correctness state.**

Correct builds survive unavailable cache state. Secret storage and skipping checks are unrelated and unsafe optimizations.

Review: [lesson 12](../lessons/12-operations-and-readiness.md). Domain: Security/optimization.

## 40 · D

**The workflow request cannot override the governing maximum; use an allowed value/policy.**

Retention values are bounded by governing policy. A workflow input does not grant authority to change those policies.

Review: [lesson 12](../lessons/12-operations-and-readiness.md). Domain: Security/optimization.

## Domain scoring

| Domain | Questions | Minimum study target |
| --- | --- | --- |
| W · Author/manage workflows | 01–10 (10) | 8/10 |
| C · Consume/troubleshoot | 11–17 (7) | 6/7 |
| A · Author/maintain actions | 18–24 (7) | 6/7 |
| E · Enterprise | 25–34 (10) | 8/10 |
| S · Security/optimization | 35–40 (6) | 5/6 |

These integer targets round 75% upward. Also require at least 34/40 overall. Passing a study target is not a guarantee of an official exam outcome. Complete the capstone and revisit high-confidence mistakes before judging readiness.
