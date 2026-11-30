---
name: generating-automated-tests
description: Use when a user wants to turn a manual test case from a mock TMS behind an MCP server into a Playwright automated test. Trigger by a test case ID, or phrases like "автоматизируй тест-кейс", "automate test case". Do not trigger for other test generation not based on a manual test case.
---

# Turn a manual test case into an automated Playwright test

## Overview

This skill documents only the execution steps for generating tests. The **single source of truth for HOW to write the test** is the `e2e-rules.md` file.

**One spec ≠ one test case.** Automating a case usually means **adding a `test(...)` to an existing `.spec.ts`** for that feature area — create a new file only when nothing covers the area yet.
## Workflow

Create a todo per step; do them in order.

### 1. Fetch the test case

Retrieve the test case via the MCP tool `mcp__demo-tms__get_testcase` with { "id": "<ID>" }. If the user gave a name instead of an ID, search first with `mcp__demo-tms__find_testcases` and pick the match. If the MCP tool is not available, STOP and report:

> The `demo-tms` MCP server is not connected in this session. Reconnect the server or start a new session, then rerun the request.

Do NOT read `mock-tms/test-cases.json` directly, start the MCP server manually, or use another retrieval method as a fallback.

If no test cases were found, STOP and ask the user.

### 2. Find a reference `.spec.ts`

Look for a `.spec.ts` file in the `test/` directory to add the new test to, based on the feature and story of the original test case. If no suitable `.spec.ts` exists for the intent of the test case, create a new one.

### 3. Choose the fixture

Fixtures are defined in `test/fixtures.ts`. Pick the fixture that matches the role of the test case.    

By default, use the `newUser` fixture. If the test case has a precondition that requires a different role, pick the fixture that matches the role. **If ambiguous, ask the user**.

### 4. Write the test

- For guidance on style, read `e2e-rules.md`.
- If a page object or its method needs to be created, __ASK__ first.
- Use the test case metadata (feature, story, test ID) to fill the metadata for the new test.

### 5. Run checks

The checks below are all **check-only**, and (with the exception of `tsc`) only apply to the files you touched. Fix failures with auto-fixers scoped to the files you touched, then re-run. Run the checks in this order, stop and fix on the first failure:

1. **Lint** — `npx eslint <touched-files>`.
2. **Format check** — `npx prettier --check <touched-files>` (check-only; fix with `npx prettier --write <same-files>`).
3. **Typecheck** — `npx tsc --noEmit` (project-wide; wrong fixture/page-object signatures surface here). Errors in files you did NOT touch: leave them alone — do not fix, do not suppress. Exception: if your change broke them (e.g. a changed fixture type), fix them even in untouched files.
4. **Targeted run** — `npx playwright test <path> -g "<test-name>"` for the test you added.

After all checks pass, verify the gates didn't touch anything they weren't supposed to: run `git status --short`, then `git restore` or delete anything that shouldn't have been changed or generated.

### 6. Report

Output the following:
- The name of the test and the path to the `spec.ts` to which it was written. Specify if it was a new file or an existing one.
- Which page object was used and/or created.
- If you've found any pre-existing `tsc` errors in files you did not touch, report them here. Otherwise, don't mention `tsc` errors.

## Common mistakes

- Creating a new `.spec.ts` per test case — one spec holds many tests; add a test to the existing spec for that Feature/Story unless none exists.
