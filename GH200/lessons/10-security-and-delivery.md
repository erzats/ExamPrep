# 10 · Secure the workflow and protect delivery

[Previous](09-custom-actions.md) · [Next](11-enterprise-and-runners.md)

## Protect what automation can do

Apply the paired secure versions:

```sh
cp GH200/workflows/10-reusable.yml .github/workflows/course-reusable.yml
cp GH200/workflows/10-secure.yml .github/workflows/course.yml
```

Both files pin remote actions to full reviewed commit SHAs with readable version comments. A mutable branch/tag can change without your YAML changing. An immutable release protects its release tag/assets, but does not make every floating alias immutable. Marketplace's verified-creator badge confirms creator identity, not that every action is safe. Review source, permissions, maintenance, and transitive dependencies. [Current guidance](../SOURCES.md) also introduces workflow dependency lockfiles; understand their additional coverage without confusing them with the app's npm lockfile.

`GITHUB_TOKEN` is a short-lived installation token scoped to the job/repository's permitted operations. Configure the minimum `permissions` at workflow/job scope. Once you specify individual permissions, unspecified permissions are set to `none` (with documented exceptions such as metadata). A job-level map overrides the workflow map; do not assume maps simply accumulate. A PAT represents a user with configured repository access/scopes and a separate expiration policy; it is not the same automatically scoped credential. Prefer appropriate GitHub App tokens over broad long-lived user credentials for cross-repository automation.

Fork PR workflows normally receive a read-only token and no repository secrets other than the limited built-in token; organization/repository policy can affect this. Requiring approval for a contributor's run does not make their code trustworthy. `pull_request_target` and `workflow_run` can execute with privilege: never combine a privileged workflow with execution of untrusted checked-out code or artifacts. Keep contribution tests unprivileged and validate the trust boundary before a privileged follow-up.

## Prevent script injection

Avoid putting untrusted event text directly into a shell program:

```yaml
# UNSAFE excerpt: do not run this pattern
run: echo "${{ github.event.pull_request.title }}"
```

An attacker can make the value become shell syntax during expression interpolation. Pass it as data instead:

```yaml
env:
  PR_TITLE: ${{ github.event.pull_request.title }}
run: printf '%s\n' "$PR_TITLE"
```

This keeps the variable's contents from being parsed as script syntax. Still validate values passed to commands, never `eval` them, and quote shell expansions. `secrets` are not directly usable in `if`; map a needed secret into an environment variable at an appropriate scope and test availability without printing it. Masking is a backstop, not a reason to expose values or transformed secrets.

## Protect delivery with an environment

The new `deploy-demo` job runs only on a manual `deploy: true` request for `refs/heads/main`, after tests, database, and package succeed. It references `environment: course-demo`, downloads the built artifact, and prints its SHA-256. **This is a deployment simulation; it contacts no cloud and grants no cloud access.** An environment name alone does not configure approval gates.

For a public personal repo, create `course-demo` in repository Settings → Environments, restrict deployment branches to `main`, and configure required reviewers if available. Self-review must be allowed for a solo exercise, or use a collaborator; if you enable prevent-self-review without another eligible reviewer, the run will remain waiting. Observe the pending job before approval. If your repo/plan does not expose protections, complete the same decision scenario on paper. The guide does not require a paid upgrade. A deployment branch restriction alone is not proof that every upstream input is trusted.

## OIDC and provenance scenarios

To deploy to a real cloud, replace a long-lived cloud secret with an OIDC trust relationship where supported. The deployment job needs `id-token: write` to request an identity token, plus separate permissions such as `contents: read`. The provider must trust the correct issuer, audience, repository/ref or environment subject, and grant a narrowly scoped cloud role. The workflow's permission alone does not create cloud authorization. A provider login action performs the exchange; no universal cloud-neutral YAML can configure that account for you.

An artifact attestation binds provenance claims to an artifact digest and workflow identity. It does not prove the code is bug-free or grant deployment permission. Conceptual additions to a trusted build are:

```yaml
permissions:
  contents: read
  id-token: write
  attestations: write
# Later: invoke a reviewed/pinned attestation action for the exact build path.
```

The current [attestation guide](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations) supplies the supported action/version and setup. A verifier can run `gh attestation verify PATH --repo OWNER/REPO` and check expected identity/policy before promotion. For a Free personal account, use a public repo for optional attestation practice; private availability differs. This course requires reasoning about issuance and verification, not creating cloud resources.

## Lab and checks

Dispatch with deploy false: the simulation skips. On `main`, dispatch with deploy true: observe the environment gate if configured, approve, and find the artifact hash. Then reason about a feature-branch dispatch and a fork PR. Neither should reach this simulated delivery job.

**Evidence:** record the false/true outcomes, distinguish a YAML condition from an externally configured protection rule, and identify where real cloud trust would need configuring.

1. Why doesn't `id-token: write` alone authorize deployment to a cloud subscription?
2. Why is mapping a PR title into a quoted environment variable safer than embedding it into `run`?
3. Does a full SHA pin eliminate the need to review action updates or verify artifact provenance?

Read further: [secure use](https://docs.github.com/en/actions/reference/security/secure-use), [token authentication](https://docs.github.com/en/actions/concepts/security/github_token), [OIDC](https://docs.github.com/en/actions/concepts/security/openid-connect), and [environment protections](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
