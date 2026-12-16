# Benchmark A

After lessons 01–04. 12 points; suggested 15 minutes. Covers the execution model, CI setup, triggers, and step data. Aim for at least 10/12.

[Scoring rules](README.md) · [Record results](../PROGRESS.md)

Choose one best answer for each question. Write answers and confidence before opening the key.


## 01

A workflow has two jobs with no `needs`, each with two shell steps. Which ordering is guaranteed?

A. Steps run in order within each job; the jobs may overlap.

B. Jobs always run alphabetically by ID.

C. All four steps run in file order across both jobs.

D. Every step runs on a separate hosted runner.

## 02

You committed `GH200/workflows/ci.yml`, but it never appears as a workflow. What is the first fix?

A. Place the active definition directly in `.github/workflows/`.

B. Rename every job to `build`.

C. Add a Marketplace badge.

D. Set `actions: write` on the token.

## 03

A fresh hosted job runs `npm test` in `GH200/app`, but that directory is missing. What setup step is absent?

A. An environment approval gate.

B. Checkout of the repository before running commands in its directory.

C. A cron schedule.

D. A reusable workflow output.

## 04

What does `actions/setup-node@v7` with `node-version: '24'` select?

A. Node 24 only for the action runtime, leaving app commands unchanged.

B. Revision v7 of the setup action and Node 24 for application commands.

C. The repository branch named 24.

D. Node 7 for application commands and action version 24.

## 05

The workflow has PR branch filter `main` and path filter `GH200/app/**`. A PR from `feature` to `main` changes only `notes.md`. What happens?

A. It runs only after merging.

B. The workflow starts but every job is automatically marked failed.

C. It runs because the base branch matches; paths are an alternative.

D. This PR event does not start the workflow because the path filter fails.

## 06

What does `17 8 * * 1` request?

A. A monthly run on the eighth day at 17:01.

B. A weekly scheduled run on Monday at 08:17 UTC, subject to scheduling delay.

C. A run every 17 minutes starting at 08:00 local time.

D. An exact guaranteed run on Monday at 08:17 in the learner timezone.

## 07

Which change best cancels obsolete runs for the same workflow and ref?

A. A concurrency group using workflow/ref with `cancel-in-progress: true`.

B. A three-day artifact retention policy.

C. An environment variable called `CANCEL_OLD`.

D. A matrix with `fail-fast: true`.

## 08

A shell step writes `LEVEL=core` to `$GITHUB_ENV`. Which scope receives it from that write?

A. All jobs in every workflow in the repository.

B. Only the next scheduled run.

C. The writing shell immediately and all other jobs.

D. Later steps in that same job.

## 09

A step has `name: capture` and writes `value=7` to `$GITHUB_OUTPUT`. A later step reads `steps.capture.outputs.value`. What is missing?

A. A global `output: true` flag.

B. A job-level environment named capture.

C. An `id: capture` on the producing step.

D. A second display name.

## 10

A boolean manual input named `verbose` is false. Which condition uses the typed boolean directly?

A. `if: "$VERBOSE"`

B. `if: workflow_dispatch.verbose`

C. `${{ github.event.inputs.verbose }}` as a boolean without conversion

D. `${{ inputs.verbose == true }}`

## 11

Where should a step append a Markdown report intended for the workflow run summary?

A. `$GITHUB_ENV`

B. The Actions cache key

C. `$GITHUB_STEP_SUMMARY`

D. `$GITHUB_OUTPUT` without a named output

## 12

A test command exits nonzero. With default step behavior, what happens?

A. The workflow treats stderr as harmless and always succeeds.

B. The runner automatically repairs the source and retries.

C. The step fails and later ordinary steps in the job are skipped.

D. All prior successful steps are erased from the log.

When finished, score with the [separate answer key](../answers/A-foundations.md). Record concepts missed, not just letters.
