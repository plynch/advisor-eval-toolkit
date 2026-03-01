# Artifacts and History

Each run writes a timestamped folder under `artifacts/advisor-evals/`.

## Per-Run Files

- `results.json`: machine-readable run and case details.
- `results.md`: human-readable summary.
- `langsmith-runs.json`: linked trace metadata.
- `langsmith-runs.md`: trace links list.
- `screenshots/*.png`: per-case screenshots.

Example:

```text
artifacts/advisor-evals/2026-03-01T19-50-52-434Z_live.critical.cases_advisor_eval_2026-03-01T19-50-51-680Z/
```

## Latest Convenience Mirrors

The harness also updates:

- `artifacts/advisor-evals/results.json`
- `artifacts/advisor-evals/results.md`
- `artifacts/advisor-evals/langsmith-runs.json`
- `artifacts/advisor-evals/langsmith-runs.md`
- `artifacts/advisor-evals/latest-run-id.txt`
- `artifacts/advisor-evals/latest-run-path.txt`

## Historical Regression Tracking

Run history files:

- `artifacts/advisor-evals/history.json`
- `artifacts/advisor-evals/history.md`

For each suite/mode, the harness compares against the previous run and reports:

- pass-rate delta,
- newly failing cases,
- resolved failures.

## Evidence Freeze Pattern

For submission or release evidence:

1. copy selected run folders from `artifacts/advisor-evals/` to `eval/advisor/runs/`,
2. update README/evidence index links to those frozen snapshots.
