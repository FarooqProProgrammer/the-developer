# Git and Collaboration

## Table of Contents

- [Pre-Commit Self-Review](#pre-commit-self-review)
- [Commit & Branch Discipline](#commit--branch-discipline)
- [Pull Request Readiness](#pull-request-readiness)
- [Documentation & Handoff](#documentation--handoff)
- [Authoritative Resources](#authoritative-resources)

## Pre-Commit Self-Review

Before staging or reporting completion, inspect the full change set:

1. Run `git status` and `git diff` to audit every modified, added, and untracked file.
2. Verify no secrets, `.env` files, build artifacts, scratch scripts, or debug statements (`console.log`, `print`, `debugger`) remain.
3. Confirm every changed line traces directly to the requested task.
4. Verify formatting, lint rules, and tests pass on the exact working tree state.

## Commit & Branch Discipline

- **Atomic commits**: Group changes into logical, self-contained units that build and pass tests independently.
- **Meaningful commit messages**: Use imperative mood in the subject line (`fix(auth): reject expired refresh tokens`) and explain *why* in the body when non-obvious.
- **Respect repository history**: Never force-push shared branches, rewrite published history without explicit approval, or bypass pre-commit/CI hooks.
- **Check project attribution rules**: Follow repo guidelines on commit trailers and branch naming.

## Pull Request Readiness

Structure PR descriptions for fast, confident code review:

- **What & Why**: Concise summary of the behavioral change and motivation.
- **Key Design Choices**: Trade-offs considered, alternatives rejected, and migration/config impacts.
- **Verification Evidence**: Exact checks executed (unit, integration, manual verification) and their scope.
- **Risk & Rollback**: Any backward-compatibility notes, feature flags, or deployment steps.

## Documentation & Handoff

- **Task Completion Record (`.superpower/task-completion.md`)**: For every completed task, generate `.superpower/task-completion.md` detailing the task objective, list of modified/added files, verification commands executed with exit results, and architectural trade-offs.
- **Maintain `AGENTS.md` / `Agent.md`**: Update `AGENTS.md` to reflect new conventions, build/test commands, lessons learned, or newly established system boundaries for future agent sessions.
- Update README, API docs, or config examples when public behavior, CLI flags, env vars, or schemas change.
- Keep documentation concise and accurate to the implemented code—never document unimplemented flags or speculative behavior.
- In final handoffs to users or teammates, lead with the outcome, link exact file paths and symbols changed, list verification results honestly, and call out any follow-up items.

## Authoritative Resources

- **[Google Engineering Practices — How to Do a Code Review](https://google.github.io/eng-practices/review/reviewer/)**: The industry-standard guide on code health, reviewer responsibilities, speed of reviews, and constructive comments.
- **[Conventional Commits Specification](https://www.conventionalcommits.org/)**: Standardized commit conventions (`feat:`, `fix:`, `refactor:`, `chore:`) for human readability and automated semver changelogs.
- **[GitHub Flow Documentation](https://docs.github.com/en/get-started/using-github/github-flow)**: Lightweight, branch-based workflow for regular and reliable software delivery.
- **[Superpowers Framework](https://github.com/obra/superpowers)**: Agentic SDLC methodology for structured workflows, plan execution, code review handoffs, and verification before completion across any task.
- **[Pro Git Book (Scott Chacon & Ben Straub)](https://git-scm.com/book/en/v2)**: Comprehensive reference for Git internals, rebasing, branch management, and repository hygiene.

