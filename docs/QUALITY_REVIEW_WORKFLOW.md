# Quality Review Workflow

This workflow turns eval runs into actionable improvements.

## 1) Generate Eval Runs

Run one or more suites:

- `npm run eval:advisor:critical`
- `npm run eval:advisor:full`
- `npm run eval:advisor:live:critical`

Collect the run folder paths printed in harness summary.

## 2) Import Into Dashboard

While signed in on local client:

- open `http://localhost:4200/en/advisor/quality`,
- import each run's `results.json`.

No manual JWT handling is required in this reviewer flow.

## 3) Review Cases (Tool-First)

For each case:

1. compare expected any/all/forbidden tools against selected tools,
2. compare selected tools against LangSmith-traced tools,
3. inspect mismatch diagnostics,
4. open LangSmith run link to confirm trace evidence.

## 4) Save Notes

Add concise case notes:

- issue summary,
- evidence,
- proposed fix.

Notes are saved server-side for the signed-in user and can be revisited later.

## 5) Export Review Bundles

Export from dashboard:

- JSON (structured handoff for automation),
- CSV (quick human triage/review).

Recommended use:

- attach exports to release notes,
- feed JSON into follow-up scripts/agents for prioritization.
