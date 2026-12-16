# 03 · Choose when and why it runs

[Previous](02-continuous-integration.md) · [Next](04-contexts-and-data.md)

## Events decide whether a run exists

Version 02 runs broadly. [03-events.yml](../workflows/03-events.yml) gives the same CI a more deliberate purpose:

```sh
cp GH200/workflows/03-events.yml .github/workflows/course.yml
```

```yaml
on:
  push:
    branches: [main]
    paths: ['GH200/app/**', 'GH200/actions/**', '.github/workflows/**']
  pull_request:
    branches: [main]
    paths: ['GH200/app/**', 'GH200/actions/**', '.github/workflows/**']
  workflow_dispatch:
    inputs:
      verbose:
        description: Show extra diagnostics
        type: boolean
        required: false
        default: false
  schedule:
    - cron: '17 8 * * 1'
  repository_dispatch:
    types: [course-check]
```

Within one event, the branch and path filters must both match. For a PR, `branches` tests the **target/base branch**, not the contributor's source branch. Separate events are alternatives. A docs-only change can therefore produce no CI run, while a manual run can still start regardless of these push/PR filters. Be careful applying path filters to required checks: a filtered-out workflow can leave a required check pending.

`workflow_dispatch` supports string, boolean, choice, number, and environment inputs. A dispatch input supplies a value; it does not automatically bind a job to an environment. The workflow must be present on the default branch for manual dispatch; you can select an eligible ref to run. Our boolean will control a step in lesson 04.

The five cron fields are minute, hour, day-of-month, month, day-of-week. This entry requests Monday 08:17 UTC. Scheduling can be delayed and is not a precise timer. Scheduled runs use the latest default-branch revision; the workflow must exist there. Stop scheduled practice runs when finished. `repository_dispatch` is an external/API-triggered event with a custom type; it also requires the workflow on the default branch. An ordinary webhook event such as `issues` or `release` can have its own activity-type filters.

For another purpose change to the **same workflow**, add a choice alongside `verbose` under `workflow_dispatch.inputs`:

```yaml
channel:
  description: Report channel
  type: choice
  required: true
  default: practice
  options: [practice, review]
```

Map `${{ inputs.channel }}` into a step environment variable and print it with quoted `printf`. A choice is a string selection, unlike a boolean checkbox. If you have GitHub CLI access, `gh workflow run course.yml -f verbose=true` starts a manual run. `gh api --method POST repos/OWNER/REPO/dispatches -f event_type=course-check` exercises the external event after replacing the owner/repo. Both commands deliberately create runs; neither requires you to generate a PAT for this course.

The version also adds concurrency:

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

An obsolete run for the same workflow/ref can be cancelled when a newer run competes for that group. This limits overlapping work; it does not combine results or guarantee a FIFO queue. Different refs generally have different groups. PR refs differ from branch push refs, so this is not universal deduplication across all events.

## Lab: predict first

On a PR targeting `main`, change only a Markdown lesson file: expect no run from this PR filter. Then change an app test: expect CI. On the default branch, dispatch with `verbose` enabled; the value will be used after the next lesson. For each case record event, base/ref, changed path, prediction, and observed run/no-run.

**Evidence:** explain a non-trigger without confusing it with a skipped job. If using required checks in this repo, avoid imposing the filtered practice workflow as a universal merge requirement.

## Closed-book checks

1. A branch named `main-fix` opens a PR into `main` and changes an app file. Does the PR branch filter match?
2. Decode `17 8 * * 1`. Is it a guaranteed local-time appointment?
3. How does an event filter differ from a job-level `if`?

Read further: [event reference](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows). Use `pull_request` for testing contributions. The privileged `pull_request_target` event belongs in carefully designed metadata automation, not a shortcut for running untrusted PR code with secrets.

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
