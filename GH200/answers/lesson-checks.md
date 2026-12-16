# Lesson checks — explanations and exercise review

Attempt each lesson's three questions before reading that section. Each earns one point only when the key concept is correct; for an explanation question, naming a keyword alone is insufficient. Target 3/3 and the lesson's lab evidence. Revisit a miss and answer a fresh variation after a delay.

## 01 · Foundations

1. Steps run sequentially within each job. The two jobs may overlap; file order does not force one job before another. Declare `needs` when job order matters.
2. Directly under repository-root `.github/workflows/`, with a `.yml` or `.yaml` extension. `GH200/workflows/` stores inactive teaching assets, so adding the whole course does not start every example.
3. A `run: node --version` shell step is sufficient if Node is available. An action is useful for reusable packaged behavior, not mandatory for every command.

Lab: two messages appear in step order, one `hello` job runs on the selected Ubuntu image, and the evidence includes the run URL and runner key. A new commit needs pushing before the remote run can use its changes.

## 02 · CI

1. `actions/checkout` makes repository files available. Selecting a runner or installing Node does not clone source.
2. No. The action reference chooses setup-action code; its `node-version` input independently requests the app runtime. An action revision can change setup behavior, but does not simply replace that literal input with its own version.
3. `package.json` declares the project and scripts; the lockfile records the dependency/install contract used by `npm ci`. Committing both makes the install reproducible and lets CI reject disagreement, even when the dependency set is empty today.

Lab: the deliberately wrong score fails assertions in `npm test`, then a restored implementation passes in a new revision/run. Earlier failed history remains a record of the broken revision. Restoring the calculation rather than weakening assertions is required.

## 03 · Events

1. Yes, the PR filter tests its base `main`, not source `main-fix`; the app path also matches.
2. Monday at 08:17 UTC. Cron is not a guaranteed exact appointment, and local time can differ or shift with daylight saving time.
3. Event filters decide whether that event creates a workflow run. A job condition decides whether a particular job participates in a created run. A filtered-out required workflow can leave a required check pending.

Lab: a lesson-only Markdown edit does not satisfy this PR's app/action/workflow paths; a test edit does. Manual dispatch is independent of those filters. A no-run observation is meaningful only after checking the relevant event/ref and that the changed workflow is available where required.

## 04 · Contexts and data

1. No. Appending the environment file configures later steps. Also assign/export the shell variable locally if that same process needs it now.
2. Add `id: capture`. `name` is for display; step expressions use the ID.
3. `inputs.verbose` retains a boolean; `github.event.inputs.verbose` is a string. A nonempty string such as `'false'` is not a false boolean. Use the typed context or explicit validated conversion.

Lab: use a step ID and output-file write for `track=core`, then consume it in the later step. `BUILD_LABEL` is available later through the environment file; a plain export does not cross the process boundary. `inputs.verbose == true` toggles diagnostics; output Markdown appears in the run summary.

## 05 · Jobs and artifacts

1. Hosted jobs have separate workspaces. A declared dependency controls order but does not transport files. Download the uploaded artifact or recreate the file deliberately.
2. The step has an ID and writes `commit` to `GITHUB_OUTPUT`; test maps that step output to `jobs.test.outputs.commit`; package declares `needs: test`; its expression reads `needs.test.outputs.commit`. The sample maps that value into `BUILD_COMMIT` for the build command.
3. Package skips by default. A diagnostics job with the needed predecessors and a suitable status condition such as `always()` can run despite failure. Use `!cancelled()` instead when it should not run after cancellation.

Lab: `report.json` records the tested revision. A missing upload file fails with `if-no-files-found: error`, so an ordinary dependent inspect job skips. A diagnostics condition must account for status semantics. Its no-checkout shell directory must exist; reset the inherited app directory default to `.`.

## 06 · Matrices and caching

1. No. All three variants are eligible; at most two run simultaneously. Capacity can make actual concurrency lower.
2. No. Ubuntu/24 already exists and is compatible; `report: primary` enriches it. The resulting variants are Ubuntu/22, Ubuntu/24, Windows/24.
3. Proceed with normal installation/regeneration. Cache absence should cost performance rather than correctness. The setup-node npm cache stores package downloads, so even a hit does not remove the need for `npm ci`.

Lab: excluding Windows/24 as well leaves Ubuntu/22 and Ubuntu/24. Package waits for the matrix. A multi-axis matrix expands combinations; `include` is not always an extra job. All variants' SHA outputs are identical here, but do not use matrix completion order to choose different results.

## 07 · Services and debugging

1. `postgres` on port 5432 in the shared container network. Runner-host processes instead use a mapped host port such as localhost:5432.
2. A health check repeatedly tests readiness according to explicit intervals/timeouts/retries. A fixed delay may be too short on a slow machine or waste time on a fast one, and passing time is not a readiness test.
3. No. A rerun uses the original run's revision context. Start a new run for the pushed fix.

Lab: the valid service query prints `1`. A nonexistent database causes a query error in the database job. Package requires both test and database, so passing Node tests alone is insufficient. The earliest service/query error matters more than downstream skip messages. Compare a fresh passing run after repair.

## 08 · Reuse

1. `jobs.<id>.uses` calls a reusable workflow. `steps[*].uses` runs an action, including composite actions.
2. No. Pass an input or use correctly scoped configuration variables. Caller workflow-level env is not automatically inherited as callee workflow env.
3. A reusable workflow fits centrally maintained multi-job orchestration. A template gives independent starting copies; a composite bundles steps inside a single caller job. A pinned reusable reference still needs deliberate update PRs to consume newer code.

Lab: caller test logic lives in the `course-reusable.yml` callee. Its required typed Node input must be supplied. Trace step → job → callable workflow → caller job output before package consumes it. One Node literal without a matrix produces one callable test execution. Two aliases in the optional anchor workflow produce two independent jobs unless a dependency is defined. Changing an organization template does not update earlier copied workflows.

## 09 · Custom actions

1. The runner cannot load local action metadata/code until repository files exist. Checkout before the local `uses` step.
2. No. The action's runtime dependencies must ship with that action or be bundled into its released entrypoint. The consuming app's install location/dependency set is unrelated.
3. Docker container actions require Linux with Docker. Composite actions bundle existing steps in the caller's job; JavaScript actions execute a JavaScript entrypoint with the declared supported Node runtime.

Lab: valid names produce equal greetings in the JS and Docker implementations. Newlines/invalid characters must fail validation, not inject extra output records. The Docker implementation uses explicit args and `$1`; the JS action uses `INPUT_STUDENT`. Both write a named output to `GITHUB_OUTPUT`. Composite inputs are explicitly mapped into its step environment and its output metadata maps an internal output. The report's sample 80% is fixture data, not your course score.

Distribution review: own-repo local use needs no Marketplace release. Private cross-repo sharing needs explicit access/policy. A public Marketplace action needs root metadata in an eligible public action repo and a qualifying release; a breaking contract belongs in a new major. Separate moving aliases from immutable release tags, and ship updated bundles with source changes.

## 10 · Security and delivery

1. It permits requesting an identity token. The cloud provider must separately trust the issuer/audience/subject and authorize an appropriate role for the repo/ref or environment. Identity assertion is not resource authorization.
2. Direct interpolation can insert attacker-controlled shell syntax into the script before execution. A quoted environment expansion treats the title as data instead. Still validate command arguments, avoid `eval`, and avoid logging secrets.
3. No. Pinning fixes a selected code revision; it does not prove that revision is safe, keep it patched, authenticate all external dependencies, or establish an artifact's origin. Review updates and verify provenance as appropriate.

Lab: deploy=false skips; a manual main-branch run with deploy=true and successful needs reaches the configured environment gate. The name alone does not create reviewers. A feature ref or PR fails the condition. If reviewers are unavailable or no second reviewer exists with self-review prohibited, document that limitation and reason through the gate instead. The simulation prints a hash and makes no external deployment. Real OIDC needs provider-specific trust and login integration.

## 11 · Enterprise and runners

1. No. Lower-level settings cannot loosen enforced enterprise restrictions.
2. A label is a selector/capability description; all requested labels must match. A group limits which consumers can use a pool. A matching machine outside the permitted group still is not available to that job.
3. No. Secrets can be set/encrypted and listed as metadata, but stored plaintext is not retrievable. Variables are separate non-secret configuration resources.

Scenario lab:

1. Check the central private source repo's Actions access/sharing setting and caller eligibility/allowed-use policy. Merely having a path in YAML is insufficient; a token with broad scopes does not automatically resolve component policy.
2. Both group authorization and capability labels block the GPU job. Fix consumer access and provide an appropriately configured labeled capable runner; adding a label to incapable hardware is not a capability upgrade. Then verify runner online/idle/service state, application version, capacity, and networking.
3. Production credential: protected production-environment secret. Shared non-sensitive region: organization variable with selected-repository access. Confirm plan/scope availability. Keep cloud identity permissions and private network routing separate from secret storage.

Award the scenario evidence only when both blockers in case 2 and both access layers in case 1 are named. IP allowlists do not establish routes or grant application roles. Image inventory and job setup logs establish actual hosted tool versions; do not rely on a stale latest-label assumption.

## 12 · Operations and readiness

1. Time between job eligibility/queueing and runner start measures assignment/capacity delay; step timing after start measures execution. Use run/job timestamps, queue states, setup logs, and step durations rather than the total run duration alone.
2. No. A workflow cannot override its governing maximum. Select an allowed retention value or change the policy using authorized administrative settings separately.
3. A high overall score may hide a weak domain, memorized answers, or inability to implement/debug the behavior. Check domain scores, closed-book reasoning, delayed recall, and capstone evidence. The course's percentage is not Microsoft's scaled exam score.

Readiness lab: final target is at least 34/40, each domain at or above 75% (rounded upward to whole questions), and all six capstone criteria. Record limitations where enterprise/cloud behavior was studied through scenarios. Reassess with changed examples, not only the same answer letters. Check the current official scope before booking.
