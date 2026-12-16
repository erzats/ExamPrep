# 06 · Test variations and reuse downloads

[Previous](05-jobs-and-artifacts.md) · [Next](07-services-and-debugging.md)

## Expand one test definition into variants

Apply [06-matrix-cache.yml](../workflows/06-matrix-cache.yml):

```sh
cp GH200/workflows/06-matrix-cache.yml .github/workflows/course.yml
```

The test job's runner/runtime become data:

```yaml
strategy:
  fail-fast: false
  max-parallel: 2
  matrix:
    os: [ubuntu-latest, windows-latest]
    node: ['22', '24']
    exclude:
      - os: windows-latest
        node: '22'
    include:
      - os: ubuntu-latest
        node: '24'
        report: primary
runs-on: ${{ matrix.os }}
```

Start with the Cartesian product: two OS values times two runtimes gives four combinations. Exclude Windows/22, leaving three. This `include` entry enriches the existing Ubuntu/24 combination with `report: primary`; it creates no fourth job. An include entry that cannot fit an original combination without overwriting its original axis values can add a combination instead. Always enumerate concrete variants rather than counting include entries as automatically new jobs.

The setup action reads `${{ matrix.node }}`. A display name incorporates OS/runtime so logs are distinguishable. `fail-fast: false` allows other variants to continue after one fails. `max-parallel: 2` caps simultaneous matrix jobs; it does not change the variant count. `continue-on-error` is a different control: it allows an individual failure to be tolerated. Use it only for explicitly experimental coverage.

`package` waits for the matrix test job as a whole. The commit output happens to be identical across these variants, so completion order does not matter. Do not use this pattern for different per-variant values: matrix completion order is not a deterministic selector. Give variant-specific data unique names or aggregate artifacts explicitly.

## Add caching without changing correctness

```yaml
- uses: actions/setup-node@v7
  with:
    node-version: ${{ matrix.node }}
    cache: npm
    cache-dependency-path: GH200/app/package-lock.json
```

This caches npm's package download store, not a replacement for `node_modules`. Keep `npm ci` on a cache hit. A cache miss must still produce correct results; caching is an optimization. Because this app has no external dependencies, there is little performance benefit. The YAML teaches the integration without requiring a dependency-heavy app.

With an explicit `actions/cache` step, choose a key covering OS and dependency identity, for example `${{ runner.os }}-npm-${{ hashFiles('GH200/app/package-lock.json') }}`. Broader `restore-keys` allow fallback matches; an exact `cache-hit` differs from a prefix restore. New dependency content needs a new key, not in-place replacement of an existing immutable cache entry. Never cache credentials, and do not treat restored content as authenticated build evidence.

## Lab: change the experiment

Before pushing, list the three generated pairs. Run and compare with the job names. Exclude Windows/24 too; predict two remaining Ubuntu jobs. Restore the original matrix. For a no-spend personal lab, you can keep only Ubuntu after observing the cross-platform behavior; do not buy runner capacity for this exercise.

**Evidence:** supply both expansions, show that `package` waited for tests, and explain why warm-cache runs still install dependencies. OS images can change over time; setup actions explicitly select tool versions instead of assuming today's preinstalled tools.

## Closed-book checks

1. Does `max-parallel: 2` mean only two of the three variants will ever run?
2. Does this specific `include` entry add a new Ubuntu/24 job?
3. A dependency cache is missing. Should the build fail solely for that reason, or proceed through installation?

Read further: [matrix behavior](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations) and [caching](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
