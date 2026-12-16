# 05 · Coordinate jobs and move files

[Previous](04-contexts-and-data.md) · [Next](06-matrices-and-caching.md)

## A new job is a new workspace

Apply [05-jobs.yml](../workflows/05-jobs.yml):

```sh
cp GH200/workflows/05-jobs.yml .github/workflows/course.yml
```

`test → package → inspect` is now a dependency chain. `needs: test` waits for that job and normally requires success. Multiple entries require all the specified predecessors. A failed or skipped dependency normally skips downstream jobs unless a suitable status-aware condition changes that behavior. Independent jobs still run independently.

Each hosted job starts on its own runner environment. A file created by `test` does not appear in `package`; an environment variable written by `test` does not cross over either. Repeated checkout/setup in different jobs is purposeful.

## Move a small value with outputs

The test job exposes the metadata from lesson 04:

```yaml
test:
  outputs:
    commit: ${{ steps.meta.outputs.commit }}
  # runs-on and steps omitted from this excerpt
package:
  needs: test
  # runs-on and steps omitted from this excerpt
```

The package job maps `${{ needs.test.outputs.commit }}` into the `BUILD_COMMIT` environment variable for `npm run build`. Trace the route: shell writes `GITHUB_OUTPUT` → step output → job output → dependent job's `needs` context. Naming a job in an expression does not create its dependency: declare `needs`. Do not send secrets through outputs; secret-looking outputs can be redacted or withheld.

## Move a file with an artifact

The build creates `GH200/app/dist/report.json` under the repository root. Upload uses:

```yaml
- uses: actions/upload-artifact@v7.0.2
  with:
    name: course-report
    path: GH200/app/dist/report.json
    if-no-files-found: error
    retention-days: 3
```

This path is relative to the workspace, unaffected by `defaults.run.working-directory`. The `inspect` job downloads `course-report` into `downloaded/` and reads it. Its shell directory is explicitly reset to `.` because it never checks out the app. Without that override it would attempt to start in a nonexistent `GH200/app` directory.

Artifacts preserve outputs such as packages, reports, or logs for later jobs and users. A cache primarily speeds up reusable downloads or computation; you will study it next. An artifact has a retention period bounded by repository/organization settings. Different matrix variants should normally use unique artifact names; multiple jobs uploading to the same named artifact is not a reliable merge strategy.

## Lab: trace and repair

Run version 05. Download the artifact from the run page and check that its `commit` matches the run revision. Temporarily change the upload path to `GH200/app/dist/missing.json`. Predict which jobs fail or skip, then inspect the result and restore the path.

Add a separate `diagnostics` job with `needs: [test, package]` and `if: ${{ always() }}`. Have it print the upstream `result` fields, using an `env` mapping. Decide whether you want this job on cancellation too; `always()` includes cancelled runs, while `!cancelled()` is often useful when you only want failure-tolerant work on non-cancelled runs.

**Evidence:** record the artifact contents and explain why a missing file should fail the package rather than silently produce no deliverable.

## Closed-book checks

1. Why can't `inspect` simply read a file left in `package`'s filesystem?
2. Name every mapping needed to expose `steps.meta.outputs.commit` to `package`.
3. A `test` job fails. What happens to an ordinary `package` job with `needs: test`, and what condition can run diagnostics anyway?

Read further: [job outputs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs) and [workflow artifacts](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/store-and-share-data).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
