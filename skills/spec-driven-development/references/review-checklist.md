# Spec Review & Drift-Control Checklist

Run this audit before writing any implementation code.

## Pre-Code Spec Audit

- [ ] **No TBD / placeholders**: Every input, output, and error path has concrete types and behaviors.
- [ ] **Explicit non-goals**: Scope boundaries are clear to prevent feature creep during coding.
- [ ] **Failure-first coverage**: Every external dependency (DB, network, filesystem, auth) has a defined failure behavior.
- [ ] **Testable acceptance criteria**: Every `AC-*` statement can be asserted deterministically in an automated test.
- [ ] **Security & validation**: Auth checks, input limits, and secret-handling rules are specified at the boundary.

## Spec Drift Prevention Rules

1. **Spec leads code**: Never silently change a return shape, error code, or edge-case behavior in code without updating `spec.md` first.
2. **Scope lock**: If a new requirement emerges mid-implementation, pause, record it in the spec, and re-verify the plan before coding it.
3. **Traceability at handoff**: Every `AC-*` item in `spec.md` must point to a passing test or verified execution result before declaring completion.
