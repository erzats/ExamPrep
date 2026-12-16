# Saved workflow versions

These files are teaching assets. GitHub only discovers workflows directly in your repository's `.github/workflows/` directory. Run all copy commands from the repository root. Keep `GH200/` intact; paths assume this layout and a default branch named `main`.

| Lesson | Copy to `.github/workflows/course.yml` | What changes |
| --- | --- | --- |
| 01 | [01-hello.yml](01-hello.yml) | A manual workflow, one job, one shell step |
| 02 | [02-ci.yml](02-ci.yml) | Checkout, Node, dependency installation, tests |
| 03 | [03-events.yml](03-events.yml) | Filters, typed input, schedule, external event, concurrency |
| 04 | [04-data.yml](04-data.yml) | Step output, later-step environment, summary, condition |
| 05 | [05-jobs.yml](05-jobs.yml) | Job output, dependencies, artifact upload/download |
| 06 | [06-matrix-cache.yml](06-matrix-cache.yml) | OS/runtime variants and npm download cache |
| 07 | [07-services.yml](07-services.yml) | Database service, health check, extra dependency |
| 08 | [08-caller.yml](08-caller.yml) | Extract test logic into a reusable workflow |
| 09 | [09-actions.yml](09-actions.yml) | Extract report steps into a composite action |
| 10 | [10-secure.yml](10-secure.yml) | Full SHA pins and an environment-gated simulation |

At lesson 08 also copy [08-reusable.yml](08-reusable.yml) to `.github/workflows/course-reusable.yml`. Keep it there for lesson 09. At lesson 10 replace that file with [10-reusable.yml](10-reusable.yml). The caller and callee form a pair.

[anchors-demo.yml](anchors-demo.yml) and [action-types-demo.yml](action-types-demo.yml) are optional standalone manual workflows: copy them under their own filenames. They do not replace `course.yml`.

See [EVOLUTION.md](../EVOLUTION.md) for transitions and predictions. Earlier lessons use readable version tags; lesson 10 pins the same action references to repository-verified commits. Pins were resolved on 2026-12-16. An old pin still needs security review and updates. `setup-node`'s action runtime and the Node version it installs for your app are different concepts.
