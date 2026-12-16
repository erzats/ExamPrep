# 08 · Reuse workflows, templates, and YAML

[Previous](07-services-and-debugging.md) · [Next](09-custom-actions.md)

## Extract repeated workflow structure

Until now one file contained every job. Version 08 extracts tests into a reusable workflow while the caller still coordinates packaging and database checks:

```sh
cp GH200/workflows/08-reusable.yml .github/workflows/course-reusable.yml
cp GH200/workflows/08-caller.yml .github/workflows/course.yml
```

Read both complete files: [caller](../workflows/08-caller.yml), [callee](../workflows/08-reusable.yml). The callee declares `on.workflow_call`. Unlike a manual dispatch, callable inputs support boolean, number, and string types. The caller invokes it **at job level**:

```yaml
test:
  strategy:
    matrix:
      node: ['22', '24']
  uses: ./.github/workflows/course-reusable.yml
  with:
    node_version: ${{ matrix.node }}
  secrets:
    demo_token: ${{ secrets.COURSE_DEMO_TOKEN }}
```

The optional dummy secret makes the mapping visible; the workflow does not need or consume a real credential. A called workflow declares inputs/secrets, validates input types, and may expose workflow outputs. Follow `GITHUB_OUTPUT → step output → job output → workflow_call output → caller needs.test.outputs.tested_sha`. Our matrix variants all return the same SHA; do not use matrix completion order to choose differing output values.

A caller job with `uses` does not also define `runs-on` and arbitrary `steps`; the callee owns its jobs. A same-repository relative workflow reference uses the caller's commit and has no `@ref`. Cross-repository calls use `OWNER/REPO/.github/workflows/FILE.yml@REF`; pin a reviewed commit for reproducibility.

Caller workflow `env` values do not automatically propagate to the callee. Use explicit inputs, configured variables, and outputs. Secret inheritance is an option for supported same-organization/enterprise relationships, not a universal cross-owner transfer. Secrets must be forwarded at each nested call. Token permissions can stay the same or decrease through calls, not elevate. Environment secrets are resolved by jobs referencing that environment; they are not interchangeable with the caller's secret mapping.

## Choose the right reuse mechanism

| Mechanism | Reuses | Consumer relationship |
| --- | --- | --- |
| Starter/workflow template | A copied starting file | The copy evolves independently |
| Reusable workflow | One or more centrally defined jobs | Caller invokes a versioned workflow |
| Composite action | A bundle of steps | A step runs it in the current job |
| YAML anchor/alias | Repeated YAML content in one file | Parser repeats the anchored value |

An organization's `.github` repository can contain `workflow-templates/ci.yml` plus `ci.properties.json` with a name and description (and optional icon/category/file patterns). Organization visibility/access settings control which templates members can see, including non-public templates. An allowed caller and an accessible source repository are both needed for private reusable components; making a name available in YAML is insufficient.

Optional: copy [anchors-demo.yml](../workflows/anchors-demo.yml) to `.github/workflows/anchors-demo.yml`. `&hello_job` defines a mapping; `*hello_job` repeats it, giving two jobs here. Anchors stay within one YAML document. An alias is not a parameterized function and does not flatten nested lists.

The GH-200 outline also names `<<` merge syntax. Recognize the intent in general YAML: `<<: *base` imports mapping keys, with explicit local keys overriding them. **Keep this out of runnable Actions files:** GitHub's anchor implementation does not support merge keys. See the [currency note](../SOURCES.md) and linked implementation discussion. Do not mistake an exam topic mention for parser support.

## Lab and checks

Run the paired files and inspect both Node test variants. Change the input to `'24'` and remove the caller's matrix for a one-variant run, then restore. Draw the output route to the build. Optionally run the anchor demo and predict both jobs.

**Evidence:** identify where the test job actually lives, what happens when the input is missing, and why changing a copied template would not update previous consumers.

1. Is a reusable workflow invoked under `steps[*].uses` or `jobs.<id>.uses`?
2. Does a caller's workflow-level `env: BUILD_MODE: fast` automatically become the callee's workflow environment?
3. Which choice fits ten repos needing shared multi-job deployment logic: template, reusable workflow, or composite action? Explain the tradeoff.

Read further: [workflow reuse](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows) and [reuse reference](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations). Then take [Benchmark B](../assessments/B-workflows.md).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
