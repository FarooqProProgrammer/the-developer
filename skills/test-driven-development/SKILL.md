---
name: test-driven-development
description: Write a failing test before the code that makes it pass. Use when implementing a task, feature or bug fix that changes behaviour. Not for throwaway prototypes, docs or pure configuration.
---

# Test-driven development

1. **Red.** Write one small test for one behaviour (an acceptance criterion or the bug's reproduction).
2. **See it fail.** Run it. It must fail because the behaviour is missing, not because of a typo or import error. A test that passes immediately proves nothing: fix the test.
3. **Green.** Write the least code that makes it pass.
4. **See it pass.** Run it and the related tests.
5. **Refactor** while everything stays green, then take the next behaviour.

## Rules

- Test behaviour through public interfaces; mock only what is slow, external or nondeterministic.
- Never weaken, skip or delete a test to get green.
- No test framework in the project: ask before adding one, or agree a manual check and write it in the task.
