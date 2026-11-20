# Debugging and Verification

## Table of Contents

- [Root-Cause Debugging Protocol](#root-cause-debugging-protocol)
- [Testing Strategy](#testing-strategy)
- [Verification Feedback Loops](#verification-feedback-loops)
- [Honest Reporting](#honest-reporting)
- [Authoritative Resources](#authoritative-resources)

## Root-Cause Debugging Protocol

Never guess-and-patch symptoms. Follow the scientific method:

1. **Reproduce reliably**: Capture the exact failing command, inputs, environment, and stack trace/output.
2. **Isolate the boundary**: Narrow where expected state diverges from actual state using binary search (logs, tests, git bisect, or minimal repro script).
3. **Form a testable hypothesis**: Explain *why* the defect happens in the code before editing.
4. **Write a failing test**: Encode the reproduction in an automated test so the fix is permanently guarded.
5. **Fix the root cause**: Repair the underlying invariant rather than adding superficial `try/catch` or null-checks that hide broken upstream state.
6. **Verify and sweep**: Confirm the new test passes, the full suite passes, and check if the same bug pattern exists in sibling code.

### When Stuck

- Stop applying speculative edits after 2 failed attempts; re-read the full error, inspect actual runtime values, and challenge your core assumption about what code is executing.

## Testing Strategy

Design tests that prove behavior rather than mirror implementation:

- **Test behavior, not mocks**: Assert observable outputs, state transitions, and side effects. Over-mocking hides integration bugs.
- **Cover the three zones**: Happy path, boundary/empty cases, and explicit failure/error paths.
- **Keep tests deterministic and isolated**: Control clocks, randomness, network, and temp directories; clean up test artifacts; avoid order dependencies.
- **Match project test conventions**: Use the repository's existing test runner, assertion library, fixtures, and factory helpers.

## Verification Feedback Loops

Execute validation in order from fastest to broadest after the final edit:

```
1. Format / Lint  -->  2. Typecheck / Compile  -->  3. Targeted Tests  -->  4. Full Suite / Build
```

- **Fix failures immediately**: Do not stack new changes on top of a broken build or failing typecheck.
- **Re-run after any edit**: Even a "tiny cleanup" or comment/import edit can break syntax, lint, or types—re-verify after the very last change.
- **Zero-defect gate**: Maintain a strict zero error margin: 0 failed tests, 0 compiler/linter warnings, and 0 bypassed assertions. Flaky or intermittently failing tests must be investigated and resolved, never ignored.
- **Mandatory for completion**: Never declare any task complete without running the `verification-before-completion` protocol post-final-edit. A task is only complete when backed by real, successful command output.

## Honest Reporting

- Distinguish **observed facts** (exact command run, exit code, pass/fail counts) from **inferences**.
- Never declare a task "verified" if tests were skipped, mocked around the changed logic, or not run after the final edit.
- When blocked by missing dependencies, environment limits, or failing unrelated tests, state the exact blocker and evidence clearly.

## Authoritative Resources

- **[Superpowers Framework](https://github.com/obra/superpowers)**: Methodology for systematic root-cause debugging, strict test-driven development (TDD), and mandatory verification before declaring completion on any task.
- **[The Practical Test Pyramid (Martin Fowler)](https://martinfowler.com/articles/practical-test-pyramid.html)**: Strategies for structuring unit, integration, and UI tests effectively while avoiding maintenance traps.
- **[Google Testing Blog — Testing on the Toilet](https://testing.googleblog.com/)**: Practical testing tips from Google engineers, emphasizing testing behavior over implementation details and minimizing test brittleness.
- **[Software Engineering at Google (Book / Abseil Resources)](https://abseil.io/resources/swe-book/html/toc.html)**: Free, comprehensive chapters covering automated testing philosophy, unit testing, integration testing, and large-scale code maintenance.
- **[Kent Beck on Software Design & TDD](https://tidyfirst.substack.com/)**: Insights on empirical test-driven development, software design pacing, and managing technical debt.

