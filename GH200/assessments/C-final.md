# Benchmark C

After all lessons. 40 points; suggested 50 minutes. Tags: W = workflows, C = consuming/troubleshooting, A = custom actions, E = enterprise, S = security/optimization. Aim for 34/40 overall and at least 75% in each domain.

[Scoring rules](README.md) · [Record results](../PROGRESS.md)

Choose one best answer for each question. Write answers and confidence before opening the key.


## 01 [W]

A PR from feature into main changes GH200/app/src/score.mjs. Both base-branch main and app-path filters are configured. Does it match?

YAML excerpt:

```yaml
on:
  pull_request:
    branches: [main]
    paths: ['GH200/app/**']
```

A. No, because PR paths match only after merge.

B. Yes, but only if a push event also matches the same commit.

C. Yes, because both the target branch and path match.

D. No, because the source branch is not main.

## 02 [W]

A manual dispatch declares an input of type environment named target. What additional job configuration actually attaches the protection rules?

YAML excerpt:

```yaml
on:
  workflow_dispatch:
    inputs:
      target:
        type: environment
        required: true
# The deployment job currently has no environment key.
```

A. Nothing; an environment-typed input attaches protection to every job.

B. Name the job after the selected environment.

C. Set the job's environment to the selected value.

D. Set only a shell variable named ENVIRONMENT.

## 03 [W]

You need a value produced by one shell step in the next step of the same job. Which direct mechanism fits?

A. Export it in one step and rely on every future shell inheriting it.

B. Append to GITHUB_ENV and read that new value immediately in the same writing shell.

C. Append a named value to GITHUB_ENV or expose a step output and consume it explicitly.

D. Write it only to GITHUB_STEP_SUMMARY and reference it as an output.

## 04 [W]

A diagnostics job must inspect upstream results even if a dependency failed, including cancellation. Which condition fits that stated goal?

YAML excerpt:

```yaml
diagnostics:
  needs: [test, package]
  # Choose the job-level if condition below.
```

A. Use success() so diagnostics waits for success first.

B. Set needs without a condition, because needs removes status gating.

C. Use failure() alone, which also runs on successful and cancelled runs.

D. `${{ always() }}` with the relevant needs declared.

## 05 [W]

Axes os=[ubuntu,windows], node=[22,24] have no exclusions. Include {os:macos,node:24}. How many variants?

YAML excerpt:

```yaml
strategy:
  matrix:
    os: [ubuntu-latest, windows-latest]
    node: ['22', '24']
    include:
      - os: macos-latest
        node: '24'
```

A. 5

B. 3, because include replaces all existing Node 24 combinations.

C. 6, because include multiplies the whole Node axis by a third OS.

D. 4, because include only modifies existing combinations.

## 06 [W]

An application runs inside a job container with a PostgreSQL service named postgres. Which connection route is appropriate?

A. The runner host localhost address, regardless of port mappings.

B. localhost:5432 inside the job container without any network change.

C. postgres:5432 on the shared container network.

D. postgres:the-mapped-host-port even when it differs from the container port.

## 07 [W]

defaults.run.working-directory is GH200/app. An upload-artifact action must upload that app's dist/report.json. Which path input fits the supplied layout?

YAML excerpt:

```yaml
defaults:
  run:
    working-directory: GH200/app
# An upload-artifact step follows the build.
```

A. downloaded/report.json, because upload uses the later download directory.

B. dist/report.json, because defaults.run rewrites the action path input.

C. GH200/app/dist/report.json

D. ../dist/report.json, because actions always start in the app directory.

## 08 [W]

A reusable workflow exposes a job output named digest. What additional mapping exposes it as a public workflow output?

YAML excerpt:

```yaml
jobs:
  build:
    outputs:
      digest: ${{ steps.hash.outputs.digest }}
    # Runner and steps omitted; this is the callee file.
```

A. Append a named value only to GITHUB_ENV in the caller.

B. Declare the name under workflow_dispatch.inputs.

C. Declare the job output only; all job outputs are exported automatically.

D. Define on.workflow_call.outputs with a value referencing that job output.

## 09 [W]

A callee declares a boolean workflow_call input. The caller passes a non-boolean string. What should you expect?

YAML excerpt:

```yaml
# Callee contract
on:
  workflow_call:
    inputs:
      audit:
        type: boolean
        required: true
# Caller passes with: {audit: nightly}
```

A. A type-contract error; pass the correct input type.

B. The value becomes a secret because its type does not match.

C. The callee turns the unexpected value into its default without validation.

D. The callee accepts any string and treats it as true.

## 10 [W]

A workflow has an app-path filter and is marked required for all PRs. A docs-only PR has no run. What risk follows?

A. The path filter automatically exempts that PR from required checks.

B. The required check can stay pending and block merging.

C. The missing run necessarily counts as a successful required check.

D. The workflow runs anyway because required checks override trigger filters.

## 11 [C]

No workflow run appears after a scheduled time. Which investigation is most relevant?

A. Inspect test logs first, because schedules always create a run on time.

B. Move the workflow to any branch, because scheduled events use that branch.

C. Check enabled state, default-branch presence, cron interpretation, and possible scheduling delay.

D. Interpret cron in the account timezone and ignore default-branch requirements.

## 12 [C]

Only Windows/24 fails in a matrix. What is the best first evidence?

A. Rerun every variant before opening any logs.

B. Compare only the workflow display names across runs.

C. That variant's setup and failing-step logs, compared with a successful variant.

D. Inspect only the package job, even though it was skipped.

## 13 [C]

You need an artifact from run 123 locally. Which CLI command is appropriate after authentication?

A. gh workflow view course.yml, which retrieves run 123 artifacts automatically.

B. gh run view 123 --log, which also downloads all artifacts automatically.

C. gh api repos/OWNER/REPO/actions/artifacts, which downloads every artifact body automatically.

D. gh run download 123 --name course-report

## 14 [C]

Teams need a starting workflow that they can customize independently. Which mechanism fits?

A. An organization workflow template.

B. An anchor defined in the organization repo and referenced across YAML files.

C. A reusable workflow whose central job definition changes independently of local copies.

D. A composite action that creates an entire independent multi-job workflow automatically.

## 15 [C]

A workflow aliases a whole job mapping twice using an anchor. Does it automatically add a dependency between those two jobs?

A. Yes, repeated configuration shares the same runner process by default.

B. No; dependencies still require needs.

C. Yes, the alias job always waits for the anchor job.

D. Yes, alias expansion implicitly adds needs to preserve file order.

## 16 [C]

You only want the failing matrix variant rerun after a transient outage. What is a proportionate action?

A. Select the specific failed job or failed jobs using run UI/CLI facilities.

B. Push a new commit solely to rerun every workflow and all variants.

C. Change fail-fast to true and assume it reruns only the failure.

D. Delete the failed run before retrieving its diagnostic evidence.

## 17 [C]

A service job fails before tests begin because the container never becomes healthy. Where should you look first?

A. Remove the health check and assume the container is ready as soon as it starts.

B. Service image configuration, health-check diagnostics, credentials, and container startup logs.

C. Debug application assertions first, even though no application command ran.

D. Increase test retries without inspecting the service startup.

## 18 [A]

A local composite action bundles a run step. Which metadata is necessary for that step?

YAML excerpt:

```yaml
runs:
  using: composite
  steps:
    - run: echo 'hello'
      # Which step field is missing?
```

A. No shell declaration, because the caller default always supplies it.

B. A runs-on key on each composite step.

C. An explicit shell for the run step.

D. A workflow_dispatch trigger inside the composite metadata.

## 19 [A]

A JavaScript action uses runs.using: node24. What does this define?

YAML excerpt:

```yaml
runs:
  using: node24
  main: index.cjs
```

A. The minimum Node version a consumer must install in its repository.

B. The number of action steps the runner can execute concurrently.

C. The app Node version for every later shell command, even without setup-node.

D. The runtime used to execute the action's JavaScript entrypoint.

## 20 [A]

A JavaScript action imports @actions/core. What must its release include?

A. Only package.json; the runner automatically runs npm install for the action.

B. The runtime dependency code, for example in a committed bundle or shipped dependencies.

C. Only source and a dependency in the consuming app lockfile.

D. Only a local node_modules folder that is excluded from the release.

## 21 [A]

A Docker action defines args with one input. How does the supplied shell entrypoint consume that explicit argument?

A. As GITHUB_ACTION_PATH rather than a positional value.

B. As a workflow_call input automatically exposed under needs.

C. As its first positional parameter, $1.

D. As a shell source fragment that the entrypoint should eval.

## 22 [A]

An action lists greeting in outputs metadata but never writes GITHUB_OUTPUT. What is the issue?

A. The output appears as soon as its description is set.

B. Writing to GITHUB_ENV always creates an action output of the same name.

C. Declaring outputs metadata automatically copies same-named inputs.

D. The output value is not produced merely by declaring metadata.

## 23 [A]

An action changes a required input incompatibly. Which release approach communicates this?

A. Release a patch under the old major without documenting the breaking change.

B. Move the old immutable release tag to the new implementation.

C. Keep the old major alias and rely on consumers to discover the contract change.

D. A new major version with migration guidance.

## 24 [A]

You want to list a custom action on Marketplace. Which distribution setup fits?

A. A public action repository with root metadata, documented code, and a release meeting Marketplace requirements.

B. A public repo with only a nested workflow file and no root action metadata.

C. A public README plus a version tag, without action implementation files.

D. A private workflow_call definition with no action metadata.

## 25 [E]

Enterprise policy blocks an action. A repo administrator allows all actions locally. What is effective?

A. Pinning any blocked action to a SHA automatically bypasses the policy.

B. The enforced enterprise restriction still applies.

C. Only scheduled runs must obey the enterprise restriction.

D. The repo setting always overrides enterprise settings.

## 26 [E]

A private reusable workflow exists but another repo cannot call it. What two access layers should be checked?

A. Only artifact retention and the callee display name.

B. Only the caller workflow env; private access is inherited from that map.

C. Only a broad PAT scope; sharing and policy do not apply to reusable workflows.

D. The source repo's sharing/access setting and the caller's allowed-use policy.

## 27 [E]

A job requests [self-hosted, linux, gpu]. An available runner has only self-hosted and linux. Will it match?

A. Yes, group membership replaces all label requirements.

B. No, all requested labels must match.

C. Yes, any requested label is enough.

D. Yes, an idle runner gets missing capabilities installed automatically.

## 28 [E]

What is the main role of a runner group?

A. Grant API write permissions to the job token.

B. Replace the need for any runner label/capability matching.

C. Choose the installed Node version on every machine in the group.

D. Control which repositories/workflows can use a pool of runners.

## 29 [E]

A self-hosted job is queued indefinitely. What should you inspect before changing test code?

A. Increase npm test retries because all queued jobs have already started.

B. Rotate application credentials before checking whether a runner accepted the job.

C. Add continue-on-error to let the runner ignore a label mismatch.

D. Runner online/service state, group access, labels, capacity, and connectivity.

## 30 [E]

A production secret must become available only to jobs using the protected production environment. Where does it belong?

A. In environment secrets for production, with protections configured.

B. In an organization variable scoped to all repositories.

C. In an artifact protected only by its filename.

D. In a repository secret, which automatically waits for every production approval.

## 31 [E]

Many repositories share a non-sensitive region string. Which configuration fits?

A. An environment secret that automatically appears in every job.

B. An organization variable scoped to the appropriate repositories.

C. An organization secret, because all shared values must be encrypted.

D. A workflow env value in the central caller, assumed to propagate to all unrelated repos.

## 32 [E]

What does the REST API require when creating/updating an Actions secret?

A. Client-side encryption with the appropriate scope's public key and an authorized request.

B. A plaintext value submitted to the variables endpoint.

C. A GET request to recover the old plaintext before updating it.

D. A base64 encoding alone, submitted without the scope public key.

## 33 [E]

An internal API cannot be reached from a hosted runner. What does adding an IP allowlist entry alone fail to provide?

A. Only a workflow badge, since routing is automatic for all private services.

B. A network route/private connectivity and application authorization.

C. Only a broader GITHUB_TOKEN, since repository permission creates network connectivity.

D. Nothing else; an allowlist creates private routing and grants cloud roles.

## 34 [E]

A fleet relies on a tool bundled in windows-latest. How should the team handle image changes?

A. Disable runner updates indefinitely without checking action-runtime requirements.

B. Inspect image inventories/release notes and setup logs, then install or pin supported tool/image choices deliberately.

C. Change the app runtime input and assume that pins every preinstalled system tool.

D. Assume latest always maps to the same server release and installed tool versions.

## 35 [S]

A workflow needs only repository read access. What is the preferred built-in token configuration?

A. Use write-all on the built-in token for a read-only job.

B. Omit permission reasoning because checkout never uses authentication.

C. Grant contents: read and avoid unrelated write permissions.

D. Use a long-lived PAT with every repository scope by default.

## 36 [S]

Why is directly interpolating a PR title into a run script dangerous?

YAML excerpt:

```yaml
run: echo "${{ github.event.pull_request.title }}"
```

A. It is safe if the title is inside double quotes in the generated script.

B. It is safe whenever the contributor workflow run was approved.

C. Secret masking prevents the title from changing shell syntax.

D. Untrusted text can become shell program syntax during interpolation.

## 37 [S]

Which combination is required for an OIDC-based cloud deployment?

A. A long-lived cloud secret must always be retained alongside OIDC.

B. Workflow permission to request an ID token plus correctly constrained provider trust and cloud-role authorization.

C. Provider trust alone, without the workflow ability to request a token.

D. id-token: write alone; the provider automatically grants a deployment role.

## 38 [S]

What does verifying artifact provenance establish, within the verified policy?

A. Proof that every mutable action tag is permanently fixed.

B. A guarantee that the artifact has no vulnerabilities.

C. Authorization to deploy to any environment with a matching artifact filename.

D. A binding between the artifact digest and claimed build/workflow identity.

## 39 [S]

A cache miss makes CI fail before npm has attempted installation. What is the better design?

A. Require secrets in the cache so a miss can recover authentication state.

B. Skip installation and tests whenever a cache is absent.

C. Allow a normal dependency install/regeneration path; cache should optimize, not be mandatory correctness state.

D. Treat the cache as the only authoritative source of application dependencies.

## 40 [S]

Repo retention policy has a 30-day maximum. A workflow requests 365 days for an artifact. What should you conclude?

A. The artifact gets permanent retention because the requested value was too large.

B. A longer request automatically changes the repository retention setting.

C. The workflow value always wins over organization/repository policy.

D. The workflow request cannot override the governing maximum; use an allowed value/policy.

When finished, score with the [separate answer key](../answers/C-final.md). Record concepts missed, not just letters.
