# 02 · Turn the workflow into CI

[Previous](01-foundations.md) · [Next](03-events.md)

## Why CI needs more steps

Your shell step proved the runner works. To check actual source code, it must receive the repository, have the correct runtime, install declared dependencies, and run a meaningful test command. Open [02-ci.yml](../workflows/02-ci.yml), then replace your active workflow:

```sh
cp GH200/workflows/02-ci.yml .github/workflows/course.yml
```

The new step sequence is:

```yaml
steps:
  - uses: actions/checkout@v7
    with:
      persist-credentials: false
  - uses: actions/setup-node@v7
    with:
      node-version: '24'
      package-manager-cache: false
  - run: npm ci
  - run: npm test
```

`uses` selects action code. `with` supplies that action's inputs. `setup-node@v7` is the version of the **action**; `node-version: '24'` is the version of Node installed for **your commands**. They are independent. The final security lesson replaces readable action tags with full commit pins.

`npm ci` uses the committed lockfile and fails if it disagrees with `package.json`. It avoids silently updating dependencies as part of a CI run. This app has zero external dependencies, so installation is intentionally quick. Its four tests exercise scoring behavior and invalid input. `npm run build` will later create `dist/report.json` from that code.

The workflow sets `defaults.run.working-directory: GH200/app`. This applies to shell steps, not `uses` inputs. Checkout places files under the workspace root; `setup-node` does not move there or into your app directory. The first action must make the directory exist before a shell step starts in it. `shell: bash` keeps our shell syntax consistent across later OS variants.

A failing command normally fails its step; later ordinary steps are skipped. `timeout-minutes: 10` caps the job's duration. Avoid `continue-on-error` merely to hide failures: a green workflow should represent the contract you intended to test.

## Lab: verify that red means something

Commit and push version 02. Confirm a green run. In `GH200/app/src/score.mjs`, temporarily replace the computed percentage with `return 99;`. Push on a practice branch and open a PR. Inspect the assertion failures. Restore the calculation, commit, and confirm the new revision passes. Record both run URLs and explain why the earlier failed run remains failed even after a later fix.

**Evidence:** identify the failing command, expected versus actual value, and the passing revision. Do not weaken the tests to make the broken implementation pass.

## Closed-book checks

1. Which step makes `GH200/app` available on a fresh hosted runner?
2. Does changing `setup-node@v7` to a different action revision automatically change `node-version: '24'`?
3. Why keep both `package.json` and `package-lock.json`, even for this tiny app?

Read further: [setup-node](https://github.com/actions/setup-node) and [checkout](https://github.com/actions/checkout). Review supported inputs in the action's own metadata rather than inventing workflow keys.

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
