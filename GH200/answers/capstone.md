# Capstone acceptance criteria

Award one point per numbered criterion only when all its requirements are met. Target 6/6. These are acceptance rules, not the only valid implementation.

## 1. Coverage through reuse

Add a string `runner_os` input to `on.workflow_call.inputs` in the callee; set its test job `runs-on: ${{ inputs.runner_os }}`. Keep `node_version` string input. In the caller:

```yaml
test:
  strategy:
    fail-fast: false
    matrix:
      os: [ubuntu-latest, windows-latest]
      node: ['22', '24']
      exclude:
        - os: windows-latest
          node: '22'
  uses: ./.github/workflows/course-reusable.yml
  with:
    runner_os: ${{ matrix.os }}
    node_version: ${{ matrix.node }}
```

Preserve existing needed secret mapping if used. Expected variants: Ubuntu/22, Ubuntu/24, Windows/24. Callee retains `shell: bash` for its shell steps and pinned actions. Passing evidence includes these variants and the output contract.

## 2. One deliverable

`package` needs the test matrix and database. The build receives the tested SHA; the composite validates the report before upload; missing output is an error; retention is within policy. `inspect` downloads that same run artifact in its own workspace. All variants expose the same immutable run SHA, so nondeterministic matrix completion does not alter that value. Variant-specific different values would require unique naming or aggregation. An artifact is not merely a cache hit or a filename output.

## 3. Diagnostics

An illustrative new job uses:

```yaml
diagnostics:
  needs: [test, database, package]
  if: ${{ !cancelled() }}
  runs-on: ubuntu-latest
  timeout-minutes: 5
  defaults:
    run:
      working-directory: .
  steps:
    - env:
        RESULTS: ${{ toJSON(needs) }}
      run: printf '%s\n' "$RESULTS"
```

This deliberate status-check expression can run after dependency failure/skip while excluding cancellation. With a failed test or database, package/ordinary downstream jobs skip; diagnostics still reports the dependency states. Do not leak sensitive outputs in real projects: our needs data contains statuses and a public SHA. Need evidence of both the deliberate failure and a new passing run after restoration.

## 4. Delivery

Condition includes event=`workflow_dispatch`, typed deploy input=true, and ref=`refs/heads/main`; successful needs remain required. The environment exists and has protections configured where available. The participant distinguishes external protection settings from a YAML name. A scenario answer names OIDC issuer/audience/subject constraints, correct repo/ref or environment identity, role permissions, and job `id-token: write`; no actual cloud provisioning is required. Full commit pins remain in caller and callee.

## 5. Enterprise

Allowed-use policy does not grant access to the central private repo: check source sharing policy and consumer eligibility. Runner group must authorize the consumer; all requested labels including GPU must match a capable runner. Then verify route/private networking, DNS, TLS, destination firewall/IP policy, and cloud authorization independently. An IP allowlist is not routing or a role grant. Use a protected production-environment secret for the sensitive credential and an organization variable scoped to consumers for non-sensitive region configuration. Passing requires all five layers, not only one runner-label fix.

## 6. Action contract

Composite: `action.yml` inputs map to `REPORT_PATH`, script is found with `GITHUB_ACTION_PATH`, workspace resolves report location, internal step writes `GITHUB_OUTPUT`, metadata maps that score to an action output. It shares the caller job runtime. JavaScript: `node24` and `index.cjs`, `INPUT_STUDENT` validation, named output; ship runtime dependencies if added. Docker: metadata/Dockerfile/entrypoint, Linux/Docker, explicit args and output-file write. Distribution needs documented versioned code and appropriate public/private access; breaking changes need a new major. Creator verification concerns identity, pinning concerns a selected code revision, and provenance concerns an artifact's claimed origin tied to its digest. None alone proves all security properties.
