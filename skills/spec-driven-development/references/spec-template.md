# Specification & Plan Templates

Use this template to author `spec.md` before writing implementation code.

## `spec.md` Template

```markdown
# Spec: <Feature / Change Name>

## 1. Context & Goal
- **Problem**: <What problem does this solve?>
- **Actors**: <Who or what invokes this?>
- **Non-Goals**: <What is explicitly out of scope?>

## 2. Interfaces & Data Contracts
- **Entry Point**: `<function / endpoint / CLI command>`
- **Inputs**:
  - `<field>`: `<type>` — `<validation / constraints>`
- **Outputs**:
  - Success: `<type / status / payload>`
  - Side Effects: `<DB writes, events, files>`

## 3. Invariants & State Transitions
- <Invariant 1: e.g., Balance must never become negative>
- <State flow: Pending -> Processing -> Completed | Failed>

## 4. Error & Failure Matrix
| Condition | Expected Behavior | Error / Status | Retryable? |
|---|---|---|---|
| Invalid input schema | Reject before side effects | `400 Bad Request` | No |
| Unauthorized actor | Deny access, log audit event | `403 Forbidden` | No |
| Upstream timeout | Fail cleanly or retry bounded | `504 Gateway Timeout` | Yes (max 3) |

## 5. Edge Cases
- Empty / `null` / missing optional fields: <behavior>
- Duplicate / concurrent requests (idempotency): <behavior>
- Boundary limits (`0`, max length, rate limits): <behavior>

## 6. Acceptance Criteria
- **AC-1 (Happy Path)**: Given <precondition>, when <action>, then <observable outcome>.
- **AC-2 (Boundary)**: Given <boundary input>, when <action>, then <expected result>.
- **AC-3 (Failure)**: Given <failure condition>, when <action>, then <error behavior & intact invariants>.
```

## Execution Plan Template

```markdown
## Execution Plan

| Step | Slice | Covers AC | Parallelizable? | Verification |
|---|---|---|---|---|
| 1 | Define types, schemas & error types | AC-1..3 | No | Typecheck passes |
| 2 | Implement core logic + unit tests | AC-1, AC-2 | Yes | Unit tests green |
| 3 | Wire boundary handler + auth + error matrix | AC-3 | Yes | Integration tests green |
| 4 | Full suite, lint & diff audit | All | No | Zero warnings/failures |
```
