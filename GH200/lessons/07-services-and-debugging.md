# 07 · Add a service and investigate failures

[Previous](06-matrices-and-caching.md) · [Next](08-reuse.md)

## Add a dependent service

Apply [07-services.yml](../workflows/07-services.yml). The existing tests remain, and a new `database` job provisions PostgreSQL. `package` now requires both test and database success:

```sh
cp GH200/workflows/07-services.yml .github/workflows/course.yml
```

```yaml
services:
  postgres:
    image: postgres:17
    env:
      POSTGRES_USER: course
      POSTGRES_PASSWORD: course
      POSTGRES_DB: course
    ports:
      - 5432:5432
    options: >-
      --health-cmd pg_isready
      --health-interval 10s
      --health-timeout 5s
      --health-retries 5
```

These throwaway credentials are only for this isolated lab database. `services` attaches dependent containers to a job; `container` instead runs the job's steps inside a job container. Service containers and Docker actions require a Linux runner with Docker support. The job cannot assume database readiness merely because the container process started; the health check lets the service establish readiness.

For shell steps running directly on the runner, connect through a mapped host port such as `localhost:5432`. For a job running in a container, use the service's network name (`postgres`) and container port; services share a Docker network with the job container. You generally do not need host port mapping for that container-to-container path.

The complete example uses `docker exec` with `${{ job.services.postgres.id }}` and the service's own `psql` binary to run `SELECT 1`. It deliberately avoids assuming a PostgreSQL client is preinstalled on the host. This is a service smoke test, not proof that our scoring app integrates with a database. Database-integrating projects would also run their application's integration tests.

## Investigate by layer

First ask whether there is a run at all: workflow location, enabled state, default-branch requirements, filters, commit skip directives, and merge conflicts can matter. If a job is queued, investigate runner availability and selection. If a step fails, find the first meaningful error in its log; later skips are usually consequences. Distinguish setup failure, command exit status, action error, test assertion, and artifact path error.

Use the run page to expand a specific matrix job, inspect setup/image details, and download logs/artifacts. Rerun a failed job or particular job when appropriate; a rerun normally uses the original run's SHA/ref, so a pushed fix needs a new run to test that fix. Enable step/runner debug logging through the rerun UI or the documented `ACTIONS_STEP_DEBUG` / `ACTIONS_RUNNER_DEBUG` settings when ordinary logs are insufficient. Redaction is not permission to log sensitive values.

Optional CLI, after `gh auth login`, from the repository root:

```sh
gh run list --workflow course.yml --limit 5
gh run view RUN_ID --log-failed
gh run download RUN_ID --name course-report --dir /tmp/course-report
gh run rerun RUN_ID --failed
gh api repos/OWNER/REPO/actions/runs/RUN_ID/jobs
```

Replace uppercase placeholders. The run/jobs API also gives job IDs for targeted log retrieval. `gh run view RUN_ID --job JOB_ID --log` narrows the evidence to one job. Disabling a workflow pauses triggering while preserving its file/history. Deleting a workflow file removes that definition from that revision; deleting a run removes that run and its associated evidence. These are different operations.

## Lab and checks

Run version 07 and find SQL result `1`. Temporarily request a nonexistent database in the `psql` command. Explain why `package` skips even if Node tests pass; fix and start a new run.

**Evidence:** SQL success, the first database error, and the dependency-based skip. Use the UI if you do not have `gh`.

1. What hostname would an app use to reach this PostgreSQL service from a job container?
2. Why are health checks better than assuming a fixed short `sleep` proves readiness?
3. A test fix was pushed after a failed run. Does rerunning only the old failed job test the new commit?

Read further: [service containers](https://docs.github.com/en/actions/concepts/use-cases/about-service-containers) and [troubleshooting](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows).

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
