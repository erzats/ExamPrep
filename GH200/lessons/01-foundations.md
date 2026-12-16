# 01 · Workflows, runners, steps, and YAML

[Course home](../README.md) · [Next](02-continuous-integration.md)

## The mental model

An **event** asks GitHub to start a **workflow**, a YAML file stored directly under `.github/workflows/`. A workflow run schedules **jobs**. Each ordinary job selects a **runner**, the machine that executes its **steps**. Steps run in order in that job. Independent jobs may run concurrently. A step either runs a shell command with `run` or invokes an action with `uses`.

An **action** is a reusable unit of work; a workflow orchestrates the overall process. A runner is not an action, and a workflow is not the same thing as one run of that workflow. CI means automatically checking proposed changes; CD extends automation toward releasing or deploying a tested result. You will first build CI and later simulate protected delivery.

## Read your first YAML

Open the complete [01-hello.yml](../workflows/01-hello.yml):

```yaml
name: Course CI
on:
  workflow_dispatch:
permissions:
  contents: read
jobs:
  hello:
    runs-on: ubuntu-latest
    steps:
      - name: Say hello
        run: echo 'A workflow contains jobs; a job contains steps.'
```

YAML mappings use `key: value`. Indentation defines nesting; use spaces, not tabs. `jobs` is a mapping keyed by job ID (`hello`). `steps` is a sequence; the dash starts each step. `name` is a display label, while IDs let other configuration refer to a job or step. `workflow_dispatch:` has no configuration here; its presence enables the manual trigger. `permissions` limits the built-in token, which you will study later.

`ubuntu-latest` chooses a GitHub-hosted Linux image. It does not mean your laptop's OS, and the image behind `latest` can change. This shell step needs no repository files, so it needs no checkout. A runner does not automatically clone your repository for arbitrary shell steps.

## Lab: observe the layers

Follow the README setup if you have not already. Manually run `course.yml`, expand the `hello` job and `Say hello` step, and find the message. Add a second `run` step that prints another message, commit, push, and run it again. Predict their execution order first.

**Evidence:** record the run URL and the two step names in order. Explain which YAML key chose the runner. A valid YAML document alone is insufficient: Actions also checks its own workflow schema.

## Closed-book checks

1. A workflow has two jobs with no dependencies, each containing three steps. Which ordering is guaranteed?
2. Where must the workflow file live to be discovered, and why is `GH200/workflows/01-hello.yml` inactive?
3. You need to execute `node --version`. Do you use a shell step or must you create an action?

Read further: [workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax). Enable the GitHub Actions VS Code extension if you use VS Code: schema completion catches misplaced keys and expression mistakes, but a successful real run still supplies execution evidence.

[Check your answers](../answers/lesson-checks.md) only after attempting the questions.
