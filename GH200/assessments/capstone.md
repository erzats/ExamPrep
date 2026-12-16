# Capstone: extend, diagnose, and explain

Start from your lesson 10 paired workflow files and the supplied app/actions. Use a practice branch. You may consult GitHub Docs, but attempt the changes before opening the [capstone key](../answers/capstone.md). This is an applied assessment, separate from the 40-point final benchmark. Allow roughly 45–75 minutes.

## 1. Preserve coverage through reuse

Restore Ubuntu and Windows coverage for Node 22/24 using the reusable test workflow. Exclude Windows/22. The caller must own the matrix and pass OS/runtime as typed callee inputs. Preserve test failure propagation and the tested SHA output. Predict the three variants before running.

## 2. Build and share one deliverable

Keep packaging dependent on the tests and database probe. The package must contain the tested commit, pass report validation through the composite action, and upload successfully with an allowed short retention. Inspect the downloaded file in a separate job. Explain why the commit output is safe here despite the test matrix, and why differing per-variant outputs would need another design.

## 3. Add failure-tolerant diagnostics

Add a job that reports upstream results even after failure, but does not run after cancellation. Temporarily break a real assertion or service query, predict which jobs fail/skip/run, then confirm the log. Restore and obtain a new passing run. Do not use `continue-on-error` to hide test failure.

## 4. Keep delivery protected

Demonstrate that the deployment simulation runs only for explicit manual deployment on main and successful prerequisites. Show the configured environment gate, or explain its effect in a scenario if unavailable. Identify what cloud-side OIDC trust would need to change for a real deployment. Keep remote action references pinned in both files.

## 5. Diagnose the enterprise case

A private central workflow is allowed by policy but inaccessible to a consumer. Its self-hosted deployment job is queued: the runner is online, belongs to a group excluding the consumer, and lacks the requested GPU label. After fixing assignment, it still cannot reach a private cloud API. Explain the independent access, group, label, network, and identity checks. State where a production-only credential and a shared non-sensitive region should live.

## 6. Explain the action contract

Describe how the composite report action receives its path and produces its score output. Compare that with the supplied JavaScript and Docker greeting actions. Identify their files, execution runtime, input validation, output emission, and distribution/versioning requirements. Explain why a verified creator badge, a commit pin, and an artifact attestation answer different questions.

Record run URLs, your variant enumeration, a small YAML diff, and written explanations. All six criteria must meet the key's acceptance rules. Do not include credentials in your evidence. Keep a note of any part completed by scenario rather than execution.
