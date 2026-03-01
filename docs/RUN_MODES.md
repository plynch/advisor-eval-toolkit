# Run Modes

The harness supports two operational modes.

## Dev Mode (`--mode dev`)

Purpose:

- deterministic regression validation in local environment.

Behavior:

- uses local API/client URLs,
- seeds/imports case fixtures,
- runs full assertion set for deterministic suites.

Typical commands:

```bash
npm run eval:advisor:critical
npm run eval:advisor:full
```

## Live Mode (`--mode live`)

Purpose:

- production-like smoke checks against deployed advisor with real signed-in user data.

Behavior:

- no fixture seeding by default,
- uses saved browser auth state,
- supports interactive re-login on expiry,
- optimized for `live.critical.cases` gate.

Typical commands:

```bash
npm run eval:advisor:live:login
npm run eval:advisor:live:critical
```

## Auth Strategy

- `seeded`:
  - used by dev path where harness can create/prepare users.
- `live_saved_state`:
  - uses Playwright storage state (`artifacts/advisor-evals/.auth/live-storage-state.json`),
  - prompts login interactively if missing/expired.

## Recommended Release Gate

Before deployment:

1. critical `8/8` pass
2. full `50/50` pass
3. live critical `8/8` pass
