# Sources, versions, and product currency

Checked 2026-12-16. Use official sources to resolve feature/version changes before an exam or real deployment. The course's explanations, app, exercises, and practice questions are original. Links in each lesson support further study; this index collects the primary references.

## Certification scope

[Microsoft GH-200 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200) lists skills as of January 2026 and five weighted domains. [Certification overview](https://learn.microsoft.com/en-us/credentials/certifications/github-actions/) is the place to verify current exam information. Our course percentages and timing are independent training choices. They do not translate into the exam's scaled score.

## Workflow behavior

| Reference | Used for |
| --- | --- |
| [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) | Job/step structure, triggers, permissions, conditions |
| [Event reference](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows) | Filters, manual/scheduled/external events, privileged triggers |
| [Contexts reference](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) | Context availability, ref/event values |
| [Workflow commands](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands) | Environment files, outputs, summaries, annotations |
| [Job outputs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/pass-job-outputs) | Step-to-job-to-needs mapping |
| [Artifacts](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/store-and-share-data) | File transport and retained build output |
| [Matrices](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations) | Cartesian expansion, include/exclude, failure controls |
| [Caching concepts](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching) | Cache versus artifact, correctness on a miss |
| [Caching reference](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching) | Keys, access restrictions, limits and eviction |
| [Services](https://docs.github.com/en/actions/concepts/use-cases/about-service-containers) | Host/container connectivity and Linux/Docker |
| [Troubleshooting](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows) | Trigger diagnosis, logs and schedules |
| [Reuse how-to](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows) | Callable inputs, secrets and outputs |
| [Reuse reference](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations) | Access, templates, anchors/aliases, limitations |

## Actions, security, and operation

| Reference | Used for |
| --- | --- |
| [Action metadata](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax) | Composite, JavaScript and Docker contracts |
| [JavaScript tutorial](https://docs.github.com/en/actions/tutorials/create-actions/create-a-javascript-action) | Runtime/dependency packaging |
| [Marketplace publishing](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace) | Public distribution requirements |
| [Release maintenance](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/release-and-maintain-actions) | Version strategy |
| [Immutable action releases](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/using-immutable-releases-and-tags-to-manage-your-actions-releases) | Immutable releases versus moving aliases |
| [Secure use](https://docs.github.com/en/actions/reference/security/secure-use) | Injection, dependency review and trust boundaries |
| [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token) | Short-lived repository authentication |
| [OIDC](https://docs.github.com/en/actions/concepts/security/openid-connect) | Cloud federation identity/trust |
| [Environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) | Approval rules and plan/visibility availability |
| [Attestations](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations) | Provenance generation/verification, public/private availability |
| [Self-hosted runners](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners) | Groups, labels, service management, diagnosis |
| [Runner images](https://github.com/actions/runner-images) | Current image software and migration notes |
| [Organization policy](https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization) | Enforced action restrictions and approvals |
| [Secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) | Scope/access/handling |
| [Permissions/settings REST API](https://docs.github.com/en/rest/actions/permissions) | Organization/repository retention administration |
| [Artifacts REST API](https://docs.github.com/en/rest/actions/artifacts) | List/download/delete retained artifacts |
| [Billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) | Plan usage and spending controls |

## Outline/platform discrepancy: YAML merge keys

The exam outline mentions anchors, aliases, and `<<` merged mappings. GitHub's [documented examples](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations) demonstrate anchors/aliases. The [runner implementation thread](https://github.com/actions/runner/issues/1182?timeline_page=2) and [GitHub community answer](https://github.com/orgs/community/discussions/4501) distinguish the lack of merge-key support. The [feature announcement](https://github.blog/changelog/2025-09-18-actions-yaml-anchors-and-non-public-workflow-templates/) announced anchors and non-public templates.

Study the **intent** of general YAML merge syntax for recognition, but use plain aliases, explicit mappings, or callable/composite components in runnable workflows. This course does not tell you that `<<` is currently supported by Actions. If a practice/exam question assumes generic YAML merge behavior, explicit local keys override merged keys; if it asks about platform support, distinguish anchors/aliases from merge keys. Recheck the product docs if support changes.

## Newer guidance: dependency lockfiles and cache permissions

The current [workflow dependency lockfile documentation](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles) describes `.github/workflows/actions.lock`, generated by the `gh actions-lock` extension, recording direct and transitive action dependencies. It does not pin reusable workflow call references; those need their own pinned reference, and their dependencies belong to their source repo's lockfile. This is different from `GH200/app/package-lock.json`, which controls npm dependencies. Where available, follow the [onboarding guide](https://docs.github.com/en/actions/how-tos/secure-your-work/lock-workflow-dependencies); do not handwrite a lockfile or assume every older runner/server supports it. The runnable course uses full SHA pins for the outline's explicit pinning objective without requiring an extension.

The current caching reference also documents scoped `cache-mode` access. Do not assume an untrusted-trigger workflow can always write caches. Do not override secure read-only defaults just to force cache saves; continue treating restored content as untrusted. The main course does not require a write override. These current product notes supplement the exam outline rather than silently introducing mandatory paid infrastructure.

## Versions selected for the examples

These are selected versions, not a promise they will remain the newest or secure indefinitely. The corresponding refs were resolved with the GitHub repository API on the check date. Full pins are used in both lesson 10 workflow files. Earlier tags make the new concepts easier to read.

| Action | Teaching reference | Resolved commit |
| --- | --- | --- |
| [checkout](https://github.com/actions/checkout) | v7 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| [setup-node](https://github.com/actions/setup-node) | v7 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| [upload-artifact](https://github.com/actions/upload-artifact) | v7.0.2 | `cf430e030ddbb5b0abf93d22962f4752f3646cd9` |
| [download-artifact](https://github.com/actions/download-artifact) | v8.0.2 | `9000827ccba6bdab643e8b6fd33ac0654aef8333` |

The action's own runtime, app Node 22/24 matrix, hosted image version, and self-hosted runner application version are separate layers. Keep self-hosted runners current enough for Node 24 actions and verify OS/runtime prerequisites. This course targets GitHub.com standard hosted runners; GitHub Enterprise Server availability and artifact-action compatibility can differ by server version. PostgreSQL 17 and Alpine 3.22 are chosen demo image tags; for production, review/update image versions and prefer reviewed digests where appropriate.
