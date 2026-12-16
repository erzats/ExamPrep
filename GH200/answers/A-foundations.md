# Benchmark A — answer explanations

Open only after recording your responses. One point per correct answer.


## 01 · A

**Steps run in order within each job; the jobs may overlap.**

Step order is local to a job. Independent jobs can execute concurrently on separate runners.

Review: [lesson 01](../lessons/01-foundations.md). Domain: Author/manage workflows.

## 02 · A

**Place the active definition directly in `.github/workflows/`.**

GitHub discovers workflow definitions in the designated directory, not arbitrary folders containing YAML.

Review: [lesson 01](../lessons/01-foundations.md). Domain: Author/manage workflows.

## 03 · B

**Checkout of the repository before running commands in its directory.**

Hosted runner setup is not an automatic source checkout. Checkout must make the app files available first.

Review: [lesson 02](../lessons/02-continuous-integration.md). Domain: Author/manage workflows.

## 04 · B

**Revision v7 of the setup action and Node 24 for application commands.**

The action reference chooses the reusable code; its input chooses the installed app toolchain. The action runtime is declared separately by its metadata.

Review: [lesson 02](../lessons/02-continuous-integration.md). Domain: Author/manage workflows.

## 05 · D

**This PR event does not start the workflow because the path filter fails.**

Branch and path filters on the same event must both match. A non-trigger is different from a failed or skipped job.

Review: [lesson 03](../lessons/03-events.md). Domain: Author/manage workflows.

## 06 · B

**A weekly scheduled run on Monday at 08:17 UTC, subject to scheduling delay.**

Cron fields are minute, hour, day-of-month, month, day-of-week. This course entry uses UTC and is not a precise delivery guarantee.

Review: [lesson 03](../lessons/03-events.md). Domain: Author/manage workflows.

## 07 · A

**A concurrency group using workflow/ref with `cancel-in-progress: true`.**

Concurrency groups control competing runs. Matrix fail-fast instead responds to failing matrix variants.

Review: [lesson 03](../lessons/03-events.md). Domain: Author/manage workflows.

## 08 · D

**Later steps in that same job.**

Environment-file writes take effect for subsequent steps of the same job. The writing process does not gain a variable just because it appended the file.

Review: [lesson 04](../lessons/04-contexts-and-data.md). Domain: Author/manage workflows.

## 09 · C

**An `id: capture` on the producing step.**

Expressions address a step by its ID, not its display name.

Review: [lesson 04](../lessons/04-contexts-and-data.md). Domain: Author/manage workflows.

## 10 · D

**`${{ inputs.verbose == true }}`**

The inputs context preserves the boolean. Event-payload input values are strings; the nonempty string false must not be treated as a false boolean.

Review: [lesson 04](../lessons/04-contexts-and-data.md). Domain: Author/manage workflows.

## 11 · C

**`$GITHUB_STEP_SUMMARY`**

The summary file accepts Markdown. Environment and output files have different data-passing roles.

Review: [lesson 04](../lessons/04-contexts-and-data.md). Domain: Author/manage workflows.

## 12 · C

**The step fails and later ordinary steps in the job are skipped.**

Failure propagates through normal success-based execution. Explicit conditions or error tolerance can change it, but are not present here.

Review: [lesson 02](../lessons/02-continuous-integration.md). Domain: Author/manage workflows.
