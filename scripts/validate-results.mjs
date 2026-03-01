#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

function fail(message) {
  console.error(`[validate-results] ERROR: ${message}`);
  process.exit(1);
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function expectString(obj, key, errors) {
  if (typeof obj[key] !== 'string' || obj[key].trim().length === 0) {
    errors.push(`Missing or invalid string field: ${key}`);
  }
}

function expectNumber(obj, key, errors) {
  const value = obj[key];
  if (value !== undefined && (typeof value !== 'number' || Number.isNaN(value))) {
    errors.push(`Invalid numeric field: ${key}`);
  }
}

function expectArrayOfStrings(obj, key, errors) {
  if (obj[key] === undefined) {
    return;
  }
  if (!Array.isArray(obj[key]) || obj[key].some((item) => typeof item !== 'string')) {
    errors.push(`Invalid string array field: ${key}`);
  }
}

function validateCase(caseItem, index) {
  const errors = [];

  if (!isObject(caseItem)) {
    return [`Case[${index}] is not an object`];
  }

  expectString(caseItem, 'id', errors);

  if (!['passed', 'failed'].includes(caseItem.status)) {
    errors.push(`Case[${index}] has invalid status (expected passed|failed)`);
  }

  expectNumber(caseItem, 'durationMs', errors);

  expectArrayOfStrings(caseItem, 'selectedTools', errors);
  expectArrayOfStrings(caseItem, 'tracedTools', errors);
  expectArrayOfStrings(caseItem, 'expectedToolsAny', errors);
  expectArrayOfStrings(caseItem, 'expectedToolsAll', errors);
  expectArrayOfStrings(caseItem, 'forbiddenTools', errors);
  expectArrayOfStrings(caseItem, 'missingExpectedAllTools', errors);
  expectArrayOfStrings(caseItem, 'forbiddenSelectedTools', errors);
  expectArrayOfStrings(caseItem, 'selectedNotTracedTools', errors);

  if (
    caseItem.toolEvaluationPassed !== undefined &&
    typeof caseItem.toolEvaluationPassed !== 'boolean'
  ) {
    errors.push(`Case[${index}] has invalid toolEvaluationPassed (expected boolean)`);
  }

  if (
    caseItem.matchedExpectedAny !== undefined &&
    caseItem.matchedExpectedAny !== null &&
    typeof caseItem.matchedExpectedAny !== 'boolean'
  ) {
    errors.push(`Case[${index}] has invalid matchedExpectedAny (expected boolean|null)`);
  }

  if (
    caseItem.langsmithRunUrl !== undefined &&
    typeof caseItem.langsmithRunUrl !== 'string'
  ) {
    errors.push(`Case[${index}] has invalid langsmithRunUrl (expected string)`);
  }

  if (caseItem.cost !== undefined && !isObject(caseItem.cost)) {
    errors.push(`Case[${index}] has invalid cost (expected object)`);
  }

  return errors;
}

function main() {
  const targetPath = process.argv[2];
  if (!targetPath) {
    fail('Usage: node scripts/validate-results.mjs <results.json path>');
  }

  const resolvedPath = path.resolve(process.cwd(), targetPath);
  if (!fs.existsSync(resolvedPath)) {
    fail(`File does not exist: ${resolvedPath}`);
  }

  let payload;
  try {
    payload = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));
  } catch (error) {
    fail(`Invalid JSON in ${resolvedPath}: ${error.message}`);
  }

  if (!isObject(payload)) {
    fail('Root payload must be an object');
  }

  const errors = [];

  expectString(payload, 'runId', errors);
  expectString(payload, 'suite', errors);
  expectString(payload, 'mode', errors);
  expectString(payload, 'startedAt', errors);

  if (!['dev', 'live'].includes(payload.mode)) {
    errors.push('Field mode must be dev or live');
  }

  if (!Array.isArray(payload.cases)) {
    errors.push('Missing or invalid array field: cases');
  }

  expectNumber(payload, 'totalPassed', errors);
  expectNumber(payload, 'totalFailed', errors);
  expectNumber(payload, 'actualTotalCostUsd', errors);
  expectNumber(payload, 'estimatedTotalCostUsd', errors);

  const caseErrors = Array.isArray(payload.cases)
    ? payload.cases.flatMap((item, index) => validateCase(item, index))
    : [];

  if (errors.length || caseErrors.length) {
    console.error('[validate-results] Validation failed');
    for (const error of [...errors, ...caseErrors]) {
      console.error(`- ${error}`);
    }
    process.exit(1);
  }

  const totalCases = payload.cases.length;
  const passed = payload.cases.filter((item) => item.status === 'passed').length;
  const failed = totalCases - passed;
  const withLangSmith = payload.cases.filter(
    (item) => typeof item.langsmithRunUrl === 'string' && item.langsmithRunUrl.length > 0
  ).length;

  const actual = payload.actualTotalCostUsd ?? 0;
  const estimated = payload.estimatedTotalCostUsd ?? 0;

  console.log('[validate-results] OK');
  console.log(`- file: ${resolvedPath}`);
  console.log(`- runId: ${payload.runId}`);
  console.log(`- suite/mode: ${payload.suite} (${payload.mode})`);
  console.log(`- cases: ${passed}/${totalCases} passed, ${failed} failed`);
  console.log(`- LangSmith links: ${withLangSmith}/${totalCases}`);
  console.log(`- cost: actual=$${actual.toFixed(6)} estimated=$${estimated.toFixed(6)}`);
}

main();
