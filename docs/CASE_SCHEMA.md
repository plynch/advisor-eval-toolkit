# Case Schema

The harness reads YAML case files (for example `critical.cases.yaml`, `full.cases.yaml`, `live.critical.cases.yaml`).

## Core Fields

- `id`: stable case identifier.
- `prompt`: user prompt sent to advisor UI.
- `fixture`: data fixture key (dev) or `live_signed_in_user` (live mode).
- `expected_output_patterns`: regex list that must match response text.
- `forbidden_output_patterns`: regex list that must not match response text.

## Tool Expectations

- `expected_tools_any`: at least one listed tool should be selected.
- `expected_tools_all`: all listed tools must be selected.
- `forbidden_tools`: tools that must not be selected.

## Runtime-Freezed Expectations

At run time, each case stores a frozen expectation snapshot in `results.json`:

- `expectations.expectedToolsAny`
- `expectations.expectedToolsAll`
- `expectations.forbiddenTools`
- `expectations.caseSpecHash`

This prevents later suite edits from rewriting historical context.

## Tool Evaluation Assertion Block

Each case records tool-evaluation diagnostics:

- `assertions.toolEvaluation.selectedTools`
- `assertions.toolEvaluation.tracedTools`
- `assertions.toolEvaluation.matchedExpectedAny`
- `assertions.toolEvaluation.missingExpectedAllTools`
- `assertions.toolEvaluation.forbiddenSelectedTools`
- `assertions.toolEvaluation.selectedNotTracedTools`
- `assertions.toolEvaluation.passed`

Use these fields in quality review to verify expected vs actual behavior quickly.
