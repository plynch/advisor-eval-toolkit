# Limitations and Safety

## Live Non-Determinism

Live runs depend on real portfolio state, market timing, and provider behavior.  
Treat live critical as smoke/regression signal, not strict deterministic correctness proof.

## Auth State Sensitivity

Live auth state file:

- `artifacts/advisor-evals/.auth/live-storage-state.json`

Contains session material. Keep it local and never commit/share it.

## Token/Cost Telemetry Caveat

Cost output uses layered sources:

1. provider/LangSmith cost when available,
2. token-derived estimates when cost is missing,
3. heuristics only when token usage is unavailable.

Always read cost basis labels in run summaries.

## Trace-Link Flakiness

Occasionally a case can fail on trace lookup timing.  
Mitigations:

- increase LangSmith timeout,
- rerun case/suite,
- verify links once ingestion completes.

## Production Safety Guardrails

Live mode defaults to no seeding.  
Seeding in live requires explicit override flag to avoid accidental production mutation.

## Scope Limits

This toolkit supports:

- deterministic and live smoke evals,
- evidence capture,
- human review loops.

It does not replace full statistical experimentation frameworks or production A/B systems.
