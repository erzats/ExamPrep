# 09 · Build and distribute all three action types

[Previous](08-reuse.md) · [Next](10-security-and-delivery.md)

## Build a composite action from existing work

Version 09 adds a report-validation/summary action to the package job:

```sh
cp GH200/workflows/09-actions.yml .github/workflows/course.yml
```

Keep `course-reusable.yml` from lesson 08. Open [report/action.yml](../actions/report/action.yml) and [report.mjs](../actions/report/report.mjs). The caller uses:

```yaml
- name: Summarize with our composite action
  id: summary
  uses: ./GH200/actions/report
  with:
    report-path: GH200/app/dist/report.json
```

Local actions need their files checked out first. Their path is relative to the repository workspace. The report action declares `runs.using: composite`, a string input, and an output mapped from an internal step. Each composite `run` step declares a shell. `GITHUB_ACTION_PATH` locates the action's own implementation; `GITHUB_WORKSPACE` locates the checked-out repository. Neither depends on the caller's shell working directory. Composite inputs are mapped explicitly; they do not automatically create the JavaScript-style `INPUT_*` variables.

This action parses JSON, validates a numeric score, writes `score` to `GITHUB_OUTPUT`, and appends Markdown to the summary. The build's sample score is **80**, an app fixture, not your study result. Consumers can read `steps.summary.outputs.score`. A composite has no jobs or runner selection of its own. It has no direct `secrets` context; pass a needed secret explicitly as an input or environment variable, and avoid unnecessary exposure.

## Compare JavaScript and Docker actions

Both implementations are supplied; no package installation is needed for the JavaScript action.

| Type | Required implementation | Execution |
| --- | --- | --- |
| JavaScript | [action.yml](../actions/javascript/action.yml), [index.cjs](../actions/javascript/index.cjs) | `runs.using: node24`, `main: index.cjs` |
| Docker | [action.yml](../actions/docker/action.yml), [Dockerfile](../actions/docker/Dockerfile), [entrypoint.sh](../actions/docker/entrypoint.sh) | `runs.using: docker`, image/Dockerfile, entrypoint and args |
| Composite | Metadata plus scripts/steps | `runs.using: composite`, steps in caller's job |

For JavaScript and Docker actions, inputs are made available as normalized `INPUT_*` environment variables; Docker `args` is also an explicit way to pass values to the entrypoint. Our Docker action uses `$1`. Outputs require actually writing the environment file; listing `outputs` metadata alone does not compute them. Invalid input must produce a failing exit status.

JavaScript actions can use `@actions/core` for inputs, outputs, failures, and logging. If you add external dependencies, ship the files the action needs: bundle into committed distribution code (for example with a bundler) or include runtime dependencies. A consumer's `npm ci` in its app does not install dependencies for your action repository. Keep generated bundles synchronized with source. Metadata `required: true` documents an input contract; validate important input values in code rather than assuming metadata performs all runtime validation.

Docker actions isolate dependencies in an image but have image build/pull overhead and require Linux/Docker. Running them on Windows/macOS is not equivalent to a JavaScript or composite action. A prebuilt `docker://registry/image:tag` source still needs trustworthy registry and version selection; immutable releases do not authenticate arbitrary external images. Pin image digests where appropriate.

## Lab: run both implementations

Copy [action-types-demo.yml](../workflows/action-types-demo.yml) into `.github/workflows/` under that name. Dispatch it. It compares the greetings from both actions. Change the student to `Learner-2`, then to a string containing a newline, and predict success/failure. Restore the valid value. The main course workflow should also produce a summary and artifact.

**Evidence:** explain the same input/output contract across both types and locate validation failures. If Docker execution is unavailable, inspect the supplied entrypoint and reason through its arguments; the composite/JavaScript portions remain runnable on hosted Linux.

## Release and distribution scenario

Local actions can stay private in the consuming repo. Sharing a private action with other repos requires access settings and allowed-use policy. To distribute publicly, put one action at the root of its own public repo, document inputs/outputs/examples, test it, and release it. Marketplace listing requires appropriate metadata, a unique name, accepted developer terms, and current publishing requirements. Do not publish these lab actions merely to complete the course.

Use semantic versions: a breaking input/output change belongs in a new major. A convenient moving `v1` tag lets consumers receive compatible updates but is mutable. Immutable release tags/assets cannot be moved after publication; keep any moving major alias separate from an immutable release tag. Consumers can pin a full commit and use automated update PRs. Review nested action dependencies too.

## Closed-book checks

1. Why does a local `uses: ./GH200/actions/report` fail without checkout on a fresh runner?
2. A JavaScript action imports a package absent from its shipped files. Does the caller's app install fix it reliably?
3. Which action type needs Linux/Docker, and which type can bundle existing `run`/`uses` steps without a new container?

Read further: [metadata syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax), [JavaScript actions](https://docs.github.com/en/actions/tutorials/create-actions/create-a-javascript-action), [Marketplace publishing](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace), and [release maintenance](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/release-and-maintain-actions).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
