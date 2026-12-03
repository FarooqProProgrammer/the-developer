---
name: use-git-branches
description: "Enforces safe Git branching discipline for coding agents: never edit or commit directly on main/master/prod/production, always create descriptive feature/fix branches, isolate parallel agent worktrees, keep commits atomic, and protect shared history. This skill should be used before making code changes in any Git repository."
category: git
tags: "[git, branching, workflow, worktrees, collaboration, safety]"
---

# Use Git Branches

Isolate every engineering task on a dedicated, descriptively named Git branch. **Never edit or commit directly on `main`, `master`, `prod`, `production`, or any shared/release branch.**

## When to Use This Skill

This skill should be used when:
- Starting any feature, bug fix, refactor, or documentation change in a Git repository
- Running parallel agents that edit files concurrently (pair with separate branches or `git worktree`)
- Preparing changes for a pull request, code review, or clean merge

Do not use for read-only inspection (`git log`, `git status`, `git diff`) where no files are modified.

## Core Branching Workflow

### 1. Inspect State Before Branching

Check the current branch and working tree before creating a branch:

```bash
git status -sb
git branch --show-current
```

- If on `main`, `master`, `prod`, or `production` with uncommitted changes meant for a new task, carry them onto a new branch immediately (`git switch -c <branch>`).
- If uncommitted changes belong to an unrelated task, stash or commit them on their own branch first.

### 2. Create a Descriptive Branch

Branch from the latest base branch using a clear `<type>/<short-kebab-topic>` convention:

| Prefix | Use For | Example |
|---|---|---|
| `feat/` | New features or capabilities | `feat/oauth-token-refresh` |
| `fix/` | Bug fixes and regressions | `fix/null-cart-subtotal` |
| `refactor/` | Structural improvements without behavior change | `refactor/extract-auth-guard` |
| `docs/` | Documentation and spec updates | `docs/api-rate-limits` |
| `chore/` | Tooling, deps, CI, or config | `chore/upgrade-eslint-v9` |

```bash
git switch -c feat/my-feature
```

For parallel agents working simultaneously on the same repository, isolate each agent in its own worktree and branch:

```bash
git worktree add ../repo-wt-task -b feat/task-name
```

### 3. Commit Atomically on the Branch

- Stage only files belonging to the task (`git add <paths>`, avoid blind `git add -A` when unrelated files exist).
- Use imperative Conventional Commits (`feat(auth): add refresh token rotation`).
- Verify lint, typecheck, and tests pass on the branch before pushing.

### 4. Sync Safely & Protect Shared History

- Keep the branch current via `git fetch origin` followed by `git rebase origin/main` (or `git merge origin/main`) when needed.
- **Never** rewrite history or force-push (`git push --force`) on `main`, `master`, `prod`, `production`, or any shared branch.
- On a personal, unshared feature branch, use `--force-with-lease` only if a rebase is explicitly required.

### 5. Push, Handoff & Clean Up

```bash
git push -u origin <branch-name>
```

After the branch is merged:

```bash
git switch main
git pull --ff-only
git branch -d <branch-name>
```

## Non-Negotiable Guardrails

1. **Never edit or commit directly on `main` / `master` / `prod` / `production`** unless the user explicitly instructs it.
2. **Confirm destructive Git commands**: Never run `git reset --hard`, `git checkout -- .`, `git clean -fd`, or `git branch -D` without explicit user confirmation.
3. **One task, one branch**: Never mix unrelated fixes into the active feature branch.

## Limitations

- If the directory is not a Git repository (`git rev-parse --is-inside-work-tree` fails), initialize one only if requested.
- Stop and ask the user if merge/rebase conflicts affect unfamiliar business logic or require choosing between competing changes.
