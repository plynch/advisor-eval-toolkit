# Advisor Eval Toolkit

Portable toolkit docs and contracts for evaluating tool-using AI assistants in brownfield applications.

## What This Is

This repo packages the eval methodology used in AgentForge Finance Advisor work:

- deterministic dev evals with fixed cases,
- live signed-in smoke evals for production realism,
- artifact-first outputs (JSON/Markdown/screenshots),
- human-in-the-loop review workflow with structured annotations.

## Included

- `docs/`: runbooks and implementation guidance.
- `schema/`: JSON schemas for case specs and results artifacts.
- `examples/`: sanitized sample results payload.
- `scripts/validate-results.mjs`: CLI validator for `results.json` files.

## Quickstart

```bash
npm install
npm run validate:sample
```

Validate your own run artifact:

```bash
npm run validate -- /absolute/path/to/results.json
```

## Why This Is Useful

- Makes eval artifacts portable across teams.
- Forces explicit expected-vs-actual tool evaluation.
- Supports both automated pipelines and manual reviewer workflows.
- Helps teams move from ad-hoc traces to repeatable quality gates.

## Suggested Adoption Flow

1. Define cases with expected/forbidden tool sets.
2. Run deterministic dev suite and generate `results.json`.
3. Run live critical smoke suite.
4. Validate artifacts with this toolkit.
5. Import into your quality dashboard or review system.
6. Export annotations and feed remediation work.

## License

MIT
