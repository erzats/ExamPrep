# Evolve `course.yml` instead of memorizing isolated snippets

Run copy/diff commands from the repository root. Before each replacement, save or commit your exercise changes so you can compare them. Full snapshots preserve the intended end state; each lesson explains the new part. The workflow name and active file remain `Course CI` / `.github/workflows/course.yml`.

To see exactly what changed, for example:

```sh
git diff --no-index GH200/workflows/04-data.yml GH200/workflows/05-jobs.yml
```

Exit code 1 from this diff means differences were found, not that your YAML is broken.

| Transition | Need driving the change | Modification | Predict before running |
| --- | --- | --- | --- |
| 01 → 02 | Check source instead of printing a message | Checkout, runtime, lockfile install, tests; push/PR triggers | What fails if checkout is missing? |
| 02 → 03 | Control scope and invocation | Branch/path filters, typed dispatch input, schedule, repository dispatch, concurrency | Which docs-only changes trigger nothing? |
| 03 → 04 | Report execution metadata | Step ID/output, later-step env, summary, boolean condition | Which step first sees `BUILD_LABEL`? |
| 04 → 05 | Package only after tests; retain output | `needs`, job output, new build/upload and download jobs | Why does a new job need checkout or an artifact? |
| 05 → 06 | Test supported environments efficiently | Matrix runner/runtime, include/exclude, fail-fast/max-parallel, npm cache | Exactly how many test jobs exist? |
| 06 → 07 | Check a database dependency | Linux service job, health options, extra package dependency | What skips if SQL fails? |
| 07 → 08 | Share a multi-job building block | Extract test into callee; caller matrix becomes Node-only on Linux | What owns the runner now? Where did Windows coverage go? |
| 08 → 09 | Share report logic inside a job | Composite action after build, before upload | Why does this action run before the artifact is uploaded? |
| 09 → 10 | Make dependencies reproducible; gate delivery | Pin caller/callee actions, typed deploy input, protected simulation job | Why does deploy true still fail to run on a feature ref? |

The 07 → 08 change intentionally simplifies the matrix to Node 22/24 on Ubuntu while teaching reuse. To retain Windows coverage, add an OS input to the callee, use it in `runs-on`, and pass an OS axis from the caller. Do not assume extracting a workflow automatically preserves omitted matrix dimensions.

Dependencies at version 10:

```text
test (reusable workflow, Node 22 and 24) ──┐
                                         ├─ package ─ inspect
database (PostgreSQL service probe) ──────┘       │
                       test + database + package ─ deploy-demo
                                      (manual, main, deploy true, environment)
```

`package` checks out and builds the tested revision, validates/summarizes it with the local composite action, and uploads the JSON. `inspect` and `deploy-demo` use the same run artifact. This tiny output stands in for a release package. It does not implement a real deployment or database-backed application.

Independent purpose changes:

- Run only for PRs: remove `push`, schedule, and repository dispatch, retaining manual runs if useful.
- Run a nightly compatibility probe: keep a default-branch schedule and choose the runtime matrix you want to observe.
- Reuse only steps: use a composite action; do not force a full workflow call into a step.
- Copy a starting policy into a repo: use a template, understanding that existing copies will diverge.
- Protect an actual release: retain the artifact path from the trusted build, verify provenance, configure environment and provider trust outside the YAML, then add the provider-specific deployment command.

The optional anchor and action-type workflows explore separate purposes without repeatedly restructuring the main CI file. See the [snapshot index](workflows/README.md).
