# Benchmark B

After lessons 01–08. 16 points; suggested 25 minutes. Includes earlier foundations through applied workflow scenarios. Aim for at least 13/16.

[Scoring rules](README.md) · [Record results](../PROGRESS.md)

Choose one best answer for each question. Write answers and confidence before opening the key.


## 01

A new `inspect` job needs a JSON file built in `package`. What is the appropriate transfer?

A. Read it from the previous hosted runner filesystem.

B. Use only a display name containing the path.

C. Write its filename to GITHUB_ENV and assume the file moves.

D. Upload it as an artifact in package and download it in inspect, with a dependency.

## 02

The producer step writes `commit` to GITHUB_OUTPUT. Which route exposes it in another job?

A. Step name → runner label → global env.

B. Step output → producer job output → downstream needs context.

C. Summary Markdown → workflow title → secrets.

D. Cache key → workflow_dispatch input → shell export.

## 03

`package` has `needs: test` with no special condition. Test fails. What is expected?

A. Package gets the test runner and retries the tests automatically.

B. Package is skipped.

C. Package ignores the dependency and runs.

D. GitHub changes needs into an artifact download.

## 04

Matrix axes are os=[ubuntu,windows] and node=[22,24]. Exclude windows/22; include ubuntu/24 with report=primary. How many variants result?

A. 2

B. 4

C. 5

D. 3

## 05

Which setting keeps other matrix variants running after one variant fails?

A. `permissions.contents: read`

B. `retention-days: 0`

C. `strategy.max-parallel: 1` alone

D. `strategy.fail-fast: false`

## 06

A setup-node npm cache restores successfully. What should happen to `npm ci`?

A. It runs only if the event is a release.

B. It must be replaced by artifact attestation.

C. It should still run; the cache holds downloads, not a complete guaranteed installed application.

D. It should always be deleted from the workflow.

## 07

A matrix outputs different values under one shared job-output key. Which assumption is unsafe?

A. That variants may fail independently.

B. That each variant can have its own display name.

C. That a matrix can use runtime inputs.

D. That completion order deterministically selects the desired variant output.

## 08

Steps execute directly on the runner host and PostgreSQL maps `5432:5432`. Which endpoint would a host application use?

A. localhost:5432

B. github.com:5432

C. The artifact download URL

D. The service hostname only, with no host mapping needed

## 09

A workflow exists but no run is created for a docs-only PR. Which evidence should you inspect first?

A. The event branch/path filters and workflow enabled state.

B. The artifact checksum from a previous unrelated run.

C. The runner GPU temperature.

D. The final test assertion output from a nonexistent run.

## 10

A fixed commit was pushed after run 100 failed. You rerun a failed job in run 100. Which revision normally runs?

A. Run 100's original SHA/ref.

B. The latest local uncommitted files.

C. The latest default branch automatically.

D. A random successful revision.

## 11

You want to stop future scheduled runs while preserving the workflow definition and history. Choose the most direct action.

A. Delete all artifacts only.

B. Delete every workflow run.

C. Change the artifact retention to one day.

D. Disable the workflow.

## 12

Where does a caller invoke a reusable workflow?

A. Inside an npm lockfile.

B. Only at `steps[*].uses`.

C. At `jobs.<job_id>.uses`.

D. Under `services`.

## 13

Which change is needed to make a workflow callable with a typed Node-version input?

A. Place input values under the caller job's runs-on.

B. Use workflow_dispatch alone and assume every workflow can call it.

C. Set a secret with the same name and omit all declarations.

D. Declare `on.workflow_call.inputs` in the callee and pass a matching type with the caller job's with map.

## 14

A developer created a repo workflow from an organization template. The template changes tomorrow. What happens to the existing repo workflow?

A. It remains an independent copy unless someone updates it.

B. It is deleted.

C. It becomes a composite action.

D. It automatically calls the newest template on every run.

## 15

The caller has workflow-level env BUILD_MODE=fast. The callee needs that mode. What should you do?

A. Assume workflow-level env crosses the call boundary automatically.

B. Change the callee name to BUILD_MODE.

C. Pass an explicit input or use appropriately scoped configured variables.

D. Declare a runner group named fast.

## 16

A YAML anchor &shared is used as *shared later in the same workflow. What does the alias do?

A. Invokes a remote workflow by API.

B. Repeats that anchored YAML value.

C. Shares a secret with every repository.

D. Merges every later mapping and overrides all keys.

When finished, score with the [separate answer key](../answers/B-workflows.md). Record concepts missed, not just letters.
