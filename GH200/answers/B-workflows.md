# Benchmark B — answer explanations

Open only after recording your responses. One point per correct answer.


## 01 · D

**Upload it as an artifact in package and download it in inspect, with a dependency.**

Job runners are separate. Artifacts transfer files; outputs can transfer a filename or other small string but not the actual file contents automatically.

Review: [lesson 05](../lessons/05-jobs-and-artifacts.md). Domain: Author/manage workflows.

## 02 · B

**Step output → producer job output → downstream needs context.**

Map the step output in jobs.<id>.outputs, declare needs on the consumer, then read needs.<id>.outputs.commit.

Review: [lesson 05](../lessons/05-jobs-and-artifacts.md). Domain: Author/manage workflows.

## 03 · B

**Package is skipped.**

Ordinary downstream jobs require successful dependencies. Failure-tolerant diagnostics need an explicit suitable condition.

Review: [lesson 05](../lessons/05-jobs-and-artifacts.md). Domain: Author/manage workflows.

## 04 · D

**3**

Four base combinations minus one exclusion leaves three. The include entry enriches an existing compatible Ubuntu/24 variant rather than adding a duplicate.

Review: [lesson 06](../lessons/06-matrices-and-caching.md). Domain: Author/manage workflows.

## 05 · D

**`strategy.fail-fast: false`**

Fail-fast controls cancellation in response to a matrix failure. Max-parallel only controls simultaneous execution.

Review: [lesson 06](../lessons/06-matrices-and-caching.md). Domain: Author/manage workflows.

## 06 · C

**It should still run; the cache holds downloads, not a complete guaranteed installed application.**

Dependency caching optimizes installation. A hit must not replace the correctness contract or lockfile-driven install.

Review: [lesson 06](../lessons/06-matrices-and-caching.md). Domain: Author/manage workflows.

## 07 · D

**That completion order deterministically selects the desired variant output.**

Matrix order is not a stable selection mechanism. Use unique output names or a deliberate artifact aggregation design.

Review: [lesson 06](../lessons/06-matrices-and-caching.md). Domain: Author/manage workflows.

## 08 · A

**localhost:5432**

Host execution uses mapped host ports. A job container instead reaches services by their network names and container ports.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Author/manage workflows.

## 09 · A

**The event branch/path filters and workflow enabled state.**

Start at the triggering layer. Step logs cannot explain a run that was never created.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 10 · A

**Run 100's original SHA/ref.**

A rerun belongs to the original run revision. Trigger a new run to validate a pushed source change.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 11 · D

**Disable the workflow.**

Disabling suspends event-driven execution without removing the file or deliberately deleting historical evidence.

Review: [lesson 07](../lessons/07-services-and-debugging.md). Domain: Consume/troubleshoot.

## 12 · C

**At `jobs.<job_id>.uses`.**

A reusable workflow supplies job structure. A step-level uses invokes an action.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Author/manage workflows.

## 13 · D

**Declare `on.workflow_call.inputs` in the callee and pass a matching type with the caller job's with map.**

workflow_call is the reusable-workflow contract. Dispatch and callable inputs differ in trigger purpose and supported input types.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Author/manage workflows.

## 14 · A

**It remains an independent copy unless someone updates it.**

Templates scaffold copies. Reusable workflows provide centrally referenced executable definitions.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Consume/troubleshoot.

## 15 · C

**Pass an explicit input or use appropriately scoped configured variables.**

Workflow env does not automatically propagate through a reusable-workflow call. Make the data contract explicit.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Author/manage workflows.

## 16 · B

**Repeats that anchored YAML value.**

An alias repeats content within the YAML document. It is not a cross-file API or an implicit merge operator.

Review: [lesson 08](../lessons/08-reuse.md). Domain: Consume/troubleshoot.
