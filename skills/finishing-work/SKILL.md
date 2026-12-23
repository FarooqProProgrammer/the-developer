---
name: finishing-work
description: Close out a feature once all its tasks are ticked - verify every acceptance criterion, review the whole diff, update statuses, and let the developer choose how to integrate. Use when implementation is complete.
---

# Finishing work

1. Run `verification-before-completion` against every acceptance criterion; record the evidence for each `AC`.
2. Run `requesting-code-review` on the whole feature diff. Fix critical findings and verify again.
3. Only if both pass: tick the spec's criteria, set spec, plan and tasks to `status: done`, and update `AGENTS.md` if present.
4. Report the evidence, anything unverified, and ask the developer to choose: keep the branch as is, commit, push, or open a PR. Do none of these unasked, and never discard work without explicit confirmation.
