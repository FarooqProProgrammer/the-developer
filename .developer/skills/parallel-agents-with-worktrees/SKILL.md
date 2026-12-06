---
name: parallel-agents-with-worktrees
description: Run several agents at once, each in its own git worktree, on independent tasks from .developer/tasks/. Use when the developer asks to parallelize work, run tasks side by side, or use worktrees.
---

# Parallel agents with git worktrees

Each agent gets its own git worktree: a separate folder with its own branch, sharing one repository.
Agents can then edit, build and test at the same time without touching each other's files.

## When to use it

Use it when:
- An approved task file has 2 or more tasks with no dependency between them.
- The tasks touch different files or modules.
- Each task can be verified on its own (its "Done when" check does not need the others).

Do not use it when:
- Tasks depend on each other (`Depends on:` points at an unfinished task). Run those in order.
- Two tasks edit the same file, shared config, lockfile, or database migration.
- There is only one task, or the work is small enough to do faster in sequence.

## 1. Pick the tasks

1. Open `.developer/tasks/NNNN-<slug>.md`.
2. List unchecked tasks whose dependencies are all done.
3. For each, write down the files it will touch (from its `Files:` line and the plan).
4. Keep only tasks whose file lists do not overlap. Run at most 3 or 4 at once.
5. Tell the developer which tasks will run in parallel and which wait, before starting.

## 2. Create one worktree per task

Start from a clean, up to date base branch:

```bash
git status            # must be clean
git switch main       # or master / the feature base branch
git pull
```

Naming: branch `task/NNNN-T<n>-<short-name>`, folder `../<repo>-wt/NNNN-T<n>`
(outside the repo, so worktrees never nest or get committed).

```bash
git worktree add -b task/0001-T2-login-form ../the-developer-wt/0001-T2 main
git worktree add -b task/0001-T3-session-api ../the-developer-wt/0001-T3 main
git worktree list
```

Install dependencies inside each worktree if the project needs it (for example `npm install`).
Do not copy `.env` or secrets between folders unless the developer says to.

## 3. Brief each agent

Start one `task-runner` agent per worktree (or use the Agent tool with `isolation: "worktree"`,
which creates and cleans up the worktree for you). Give each agent:

- The worktree path it must work in, and that it must not edit files outside it.
- Exactly one task: its ID, title, files, and "Done when" check, copied from the task file.
- The linked plan section for context.
- That it must commit on its own branch when done, and must not push, merge, or edit the shared task file.

Example brief:

> Work only in `../the-developer-wt/0001-T2` on branch `task/0001-T2-login-form`.
> Task T2 from `.developer/tasks/0001-user-login.md`: build the login form.
> Files: `src/components/LoginForm.tsx`. Done when: `npm test LoginForm` passes.
> Commit when done. Do not push, merge, or edit `.developer/tasks/`. Report the commit hash and test output.

## 4. Avoid conflicts while they run

- Only the coordinating session (you) updates `.developer/tasks/`. Agents report back; you tick boxes.
- If an agent finds it must edit a file another agent owns, it stops and reports instead.
- Shared files (lockfiles, routes index, migrations, global config) belong to one task only.
  Do the others after it merges.
- Ports and local databases: give each worktree its own port or DB name if they run servers.

## 5. Review and merge

When an agent reports done:

1. Check its "Done when" output and look at the diff: `git -C ../the-developer-wt/0001-T2 diff main`.
2. Merge one branch at a time into the base branch, running the tests after each:

```bash
git switch main
git merge --no-ff task/0001-T2-login-form
# run tests
```

3. If a merge conflicts, resolve it in the base branch, or rebase the task branch
   (`git -C <worktree> rebase main`) and re-run its check.
4. Tick the task in `.developer/tasks/` with a one-line note.

Do not push or open a PR unless the developer asks.

## 6. Clean up

```bash
git worktree remove ../the-developer-wt/0001-T2
git branch -d task/0001-T2-login-form     # only after it is merged
git worktree prune
```

Never delete a worktree or branch that has unmerged commits without asking the developer.

## Checklist

- [ ] Tasks are independent and their files do not overlap
- [ ] Base branch clean and up to date
- [ ] One worktree + branch per task, named `task/NNNN-T<n>-...`
- [ ] Each agent briefed with one task, its folder, and its limits
- [ ] Merged one at a time with tests passing
- [ ] Task file updated, worktrees removed, merged branches deleted
