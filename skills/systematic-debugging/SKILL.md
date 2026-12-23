---
name: systematic-debugging
description: Find the root cause before changing code. Use for any bug, failing test, build error or unexpected behaviour, especially after one fix has already failed.
---

# Systematic debugging

1. **Reproduce.** Get a command or steps that fail reliably. Read the whole error and stack trace.
2. **Locate.** Check recent changes. Trace the bad value backwards to where it first goes wrong; add temporary logging at component boundaries if needed.
3. **Compare** with similar code that works and list every difference.
4. **Hypothesise.** State one cause: "X fails because Y". Test it with the smallest possible change or probe. Wrong: undo it and form a new one.
5. **Fix** the cause, not the symptom, starting with a failing test (`test-driven-development`).
6. **Verify** with `verification-before-completion` and remove temporary logging.

After three failed fixes, stop: the design or an assumption is probably wrong. Report what you know and ask the developer.
