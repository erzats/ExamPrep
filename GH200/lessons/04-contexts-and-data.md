# 04 · Expressions, contexts, and step data

[Previous](03-events.md) · [Next](05-jobs-and-artifacts.md)

## Distinguish the evaluation environments

GitHub evaluates workflow expressions such as `${{ github.ref }}` in supported configuration locations. A runner's shell later expands `$VARIABLE` in a `run` script. Context availability depends on the YAML key and the stage of execution: `steps` outputs cannot exist before their step runs. You cannot choose a runner by writing `$RUNNER_OS` in `runs-on`; that machine has not been selected yet.

Apply [04-data.yml](../workflows/04-data.yml):

```sh
cp GH200/workflows/04-data.yml .github/workflows/course.yml
```

The new plumbing is:

```yaml
- name: Capture metadata
  id: meta
  env:
    COMMIT_SHA: ${{ github.sha }}
  run: |
    echo "commit=$COMMIT_SHA" >> "$GITHUB_OUTPUT"
    echo "BUILD_LABEL=course-$GITHUB_RUN_NUMBER" >> "$GITHUB_ENV"
- name: Report run
  env:
    COMMIT_SHA: ${{ steps.meta.outputs.commit }}
  run: |
    echo "Label: $BUILD_LABEL"
    printf 'Commit: `%s`\n' "$COMMIT_SHA" >> "$GITHUB_STEP_SUMMARY"
```

`|` preserves newlines in a multiline YAML string. `>` folds most line breaks into spaces, which is useful for container options later. Each shell step is a new process. A plain `export` does not carry values to the next step. Writing `NAME=value` to `GITHUB_ENV` makes it available to **later steps in the same job**, not the writing step or other jobs. For multiline values use the documented delimiter format and ensure the delimiter cannot collide with data.

`GITHUB_OUTPUT` defines named outputs for the step identified by `id`. `GITHUB_STEP_SUMMARY` appends Markdown to the run's summary. These environment files replace old `::set-output`/`::set-env` patterns. Workflow commands such as `::warning::message`, `::error::message`, `::group::name`, `::endgroup::`, and `::add-mask::value` have separate diagnostic purposes. Marking an annotation as an error does not substitute for returning a failing exit status.

| Context | Use it for |
| --- | --- |
| `github`, `github.event`, `github.ref` | Event payload, repository, revision, ref |
| `runner`, `job` | Selected machine metadata and current job/service state |
| `env` | Workflow/job/step environment configuration |
| `vars` | Non-secret configured organization/repo/environment values |
| `secrets` | Sensitive values granted to this execution |
| `inputs` | Manual or reusable-workflow input values |
| `steps` | Earlier step outputs and outcomes |
| `needs` | Declared upstream job outputs/results |
| `matrix`, `strategy` | Selected variant and matrix execution metadata |

Workflow, job, and step `env` scopes let more specific values override broader ones. `vars` are not automatically shell variables: map them into `env` when needed. Do not dump whole contexts to logs; some contain tokens or untrusted data.

The optional diagnostics step uses `if: ${{ inputs.verbose == true }}`. In `inputs`, booleans retain their type; dispatch values in `github.event.inputs` are strings. Outputs are normally strings: use `fromJSON` for a known serialized boolean or number when typed evaluation is needed. Never assume the string `'false'` is a false boolean.

## Lab and checks

Dispatch with verbose false and then true. Observe the optional step and summary. Add a second output `track=core`, consume it in a later step, and predict whether a plain `export TEMP_FLAG=yes` would survive a step boundary.

**Evidence:** show a consumed step output, the later-step `BUILD_LABEL`, and both diagnostic-step outcomes. Do not print secrets to prove their availability.

1. Can the step writing `NEW_VALUE=hello` to `GITHUB_ENV` immediately read `$NEW_VALUE` from that write alone?
2. What is missing if `${{ steps.capture.outputs.result }}` references a step that has only `name: capture`?
3. Why is a boolean dispatch condition safer through `inputs.verbose` than by treating `github.event.inputs.verbose` as a boolean?

Read further: [contexts](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) and [workflow commands](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands). Then take [Benchmark A](../assessments/A-foundations.md) before opening its answer key.

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
