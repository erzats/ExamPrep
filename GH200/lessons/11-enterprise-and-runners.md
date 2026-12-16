# 11 · Govern automation and operate runners

[Previous](10-security-and-delivery.md) · [Next](12-operations-and-readiness.md)

## Separate three authorization decisions

Enterprise scenarios ask more than whether a workflow's YAML is correct. A component must be **allowed by policy**, **accessible to the consumer**, and able to run on an **authorized available runner**. A repository setting cannot loosen an enforced organization/enterprise restriction. Organization allowlists, blocklists, GitHub-owned/verified-action restrictions, and full-SHA requirements govern use. Access settings on a private source repo separately govern sharing. A token's API scope is another layer, not a replacement for these decisions.

For a proposed unverified third-party action, identify the owner, inspect its source and dependencies, pin its version, and route it through the organization's review/allow policy. If the organization requires review for exceptions, record approval there; there is not a universal per-action `required-reviewers` workflow key. Environment reviewers gate deployment jobs, while action-use policies and review processes control which components may run.

## Hosted versus self-hosted runners

Standard hosted jobs get managed runner images and fresh job environments. Image software changes; inspect the run's setup log and the [runner image inventory](https://github.com/actions/runner-images) to learn the exact image and tools. `ubuntu-latest` and `windows-latest` are moving labels, not permanent OS-version guarantees. Older Ubuntu images have been retired and Windows latest has migrated to newer Server images; determine the current mapping instead of memorizing an old exam-prep screenshot. Select explicit supported images when compatibility needs require it, and install tool versions with setup actions.

Self-hosted machines are provisioned, patched, secured, and scaled by their owner. They can offer private networking or specialized hardware, but persistent files and network access create risk. Prefer ephemeral, isolated runners for suitable workloads; do not run untrusted public contributions on a persistent sensitive host. Runner application updates, OS updates, Docker availability, disk space, certificates, and service uptime are operational responsibilities.

Runner labels describe capabilities; runner groups control access to pools of machines. All requested labels must match. A group permission and matching label are both needed. Example **scenario excerpt**, not a runnable personal-repo lab:

```yaml
runs-on:
  group: internal-builds
  labels: linux-x64
```

Registration at repository, organization, or enterprise scope determines where a runner can be shared. Register using GitHub's generated instructions/token, install as a service if appropriate, and verify online/idle status before targeting it. Do not place registration tokens in committed files. A runner group is not a token-permission group or an environment.

For an indefinitely queued job, first check online/idle/busy state, group repository/workflow access, exact labels, allowed runner type, concurrency, and account capacity. Then inspect runner service status, `_diag` logs, connectivity, and updates. A test cannot fail yet if no runner has accepted the job. For fleet scale, use autoscaling and ephemeral workers, and monitor queue time/utilization rather than just adding fixed idle machines.

## Networking and IP allowlists

A build that needs an internal endpoint requires a route, working DNS/TLS, and authorized credentials. GitHub-hosted public runner address ranges are not a small static list to hardcode casually. Some larger-runner offerings support static egress or private networking, subject to plan/configuration. Self-hosting in a private network is another design with a different maintenance/security burden. IP allowlists filter origin access; they do not provide network routing or grant resource authorization. Check organization/enterprise allowlist rules alongside runner access and destination firewall rules.

## Secrets and variables at scale

Scope configuration to an organization, repository, or environment. Organization values can have selected-repository access policies; plan/visibility constraints also matter. For the same secret name, the more specific repository/environment scope takes precedence over organization/repository scope. Environment values become available to the job referencing the environment according to its protection rules. Use `vars` for non-sensitive values and `secrets` for sensitive ones.

With `gh`, examples for a repo you administer include `gh secret set COURSE_TOKEN` (prompts for the value), `gh secret list`, and `gh variable set COURSE_REGION --body eastus`. `--env NAME` selects environment scope; `--org ORG` selects organization scope where supported. Via REST, secrets are encrypted client-side with the scope's public key before submission; you cannot retrieve their plaintext via a GET endpoint. Variables use their own REST endpoints and are not encrypted secrets. Audit scope/access and rotate credentials; never paste real values into the study tracker.

## No-admin scenario lab

Write a recommendation for each case; no organization purchase or runner installation is required:

1. A private reusable workflow exists, but only its own repo can access it. A consuming repo reports it unavailable. Name the source access setting and caller policy to check.
2. A GPU job sits queued although several Linux runners are idle. The group excludes the repo and none of the allowed runners has the requested GPU label. Identify both independent blockers.
3. A production job needs a sensitive credential only after approval; a region string is shared by all repos. Choose the scope and storage type for each.

**Evidence:** include policy, source access, runner, network, and token considerations where relevant. Compare your recommendations with the lesson key's scenario rubric.

## Closed-book checks

1. Can a permissive repo setting override an enterprise-enforced action blocklist?
2. What is the difference between a runner label and a runner group?
3. Can a REST read operation recover a stored GitHub Actions secret value?

Read further: [self-hosted runners](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners), [organization policies](https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization), and [secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
