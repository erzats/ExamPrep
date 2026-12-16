# GH-200: learn GitHub Actions by evolving one workflow

Start with no Actions experience. Finish able to explain, modify, troubleshoot, secure, and govern workflows against the GH-200 exam objectives. This is a self-contained course: the app, complete YAML versions, exercises, original practice questions, answer explanations, and progress records are included.

**Start here:** [Lesson 01](lessons/01-foundations.md). Follow the lessons in order. Plan for roughly 30–60 minutes per lesson, longer for the action and security labs; repeat weak areas at your own pace. These are planning estimates, not prerequisites or a countdown to exam readiness.

## Set up once

Use a personal practice repo you control. Copy this entire `GH200/` folder into the repository root. Keep the folder name and structure. Examples assume your default branch is `main`; substitute your actual branch in filters and deployment conditions if different. Use Node.js 24 locally if available; the app supports Node 22+ and has no third-party dependencies. Git and a code editor are sufficient; GitHub CLI (`gh`) and Docker are optional for the indicated exercises.

Run from the repository root:

```sh
cd GH200/app
npm ci
npm test
npm run build
cd ../..
mkdir -p .github/workflows
cp GH200/workflows/01-hello.yml .github/workflows/course.yml
git add GH200 .github/workflows/course.yml
git commit -m "Start GH-200 course"
git push
```

Make the initial workflow available on the default branch. Open **Actions → Course CI → Run workflow** and run it. Every later lesson replaces the same `course.yml`. Only copy the version for the lesson you are doing. Files under `GH200/workflows/` remain inactive examples. Do not copy every example into `.github/workflows/` at once.

Core labs use standard hosted runners and no paid service integrations. A public practice repo is convenient for environment protections; a private repo can use your plan's included Actions allowance. Check your account usage and keep paid usage disabled if you want a strict no-spend setup. No cloud account or organization administration is required. If an optional feature is unavailable, use its supplied reasoning scenario. [GitHub billing documentation](https://docs.github.com/en/billing/concepts/product-billing/github-actions) explains plan differences.

## Study loop

1. Read the lesson and explain the concept in your own words.
2. Predict what the YAML will do before running it.
3. Make the change, run it, and compare logs/results with the prediction.
4. Complete the exercise and three closed-book checks. Record your answers before opening the separate key.
5. Score with [lesson explanations](answers/lesson-checks.md). Aim for 3/3 and meet the lab's evidence criteria. If you miss one, revisit the named concept and change the YAML again without copying the solution.
6. Update [PROGRESS.md](PROGRESS.md). Take cumulative benchmarks at the indicated stops. Revisit a missed concept after a day and again about a week later, using a new example.

## Learning sequence

| Lesson | Build toward | Checkpoint |
| --- | --- | --- |
| [01](lessons/01-foundations.md) | Manual workflow and YAML structure | Predict a run |
| [02](lessons/02-continuous-integration.md) | Checkout, runtime, install, test | Cause and repair a test failure |
| [03](lessons/03-events.md) | Event filters, typed inputs, cron, concurrency | Predict triggering behavior |
| [04](lessons/04-contexts-and-data.md) | Contexts, expressions, outputs, environment files | **Benchmark A** |
| [05](lessons/05-jobs-and-artifacts.md) | Dependencies, job outputs, artifacts | Trace data across jobs |
| [06](lessons/06-matrices-and-caching.md) | Matrix expansion and dependency caching | Enumerate job variants |
| [07](lessons/07-services-and-debugging.md) | Services, logs, reruns, CLI/API | Diagnose a failed run |
| [08](lessons/08-reuse.md) | Reusable workflows, templates, anchors | **Benchmark B** |
| [09](lessons/09-custom-actions.md) | Composite, JavaScript, Docker actions | Build and compare custom actions |
| [10](lessons/10-security-and-delivery.md) | Permissions, injection, OIDC, provenance, environments | Protected simulation |
| [11](lessons/11-enterprise-and-runners.md) | Policies, runners, secrets at scale | Enterprise scenarios |
| [12](lessons/12-operations-and-readiness.md) | Retention, APIs, optimization, gap review | **Final benchmark + capstone** |

## Find your place

- [Workflow evolution](EVOLUTION.md): what changes between complete YAML versions and why.
- [Exam coverage](EXAM-MAP.md): topic coverage, practice locations, and access limitations.
- [Assessments](assessments/README.md): scoring and review rules; answers live in `answers/`.
- [Sources and currency notes](SOURCES.md): official references checked 2026-12-16 against the January 2026 GH-200 skills outline. Recheck the official outline before booking.

This course is independent study material, not an official practice exam or a source of real exam questions. Its percentage scores are learning targets; they do not convert to Microsoft's scaled exam score or guarantee a pass.
