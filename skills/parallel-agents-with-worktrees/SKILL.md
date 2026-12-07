---
name: parallel-agents-with-worktrees
description: Run several agents at once in isolated git worktrees using Wave-based scheduling, strict file ownership, diff audits, and post-wave integration checks. Use when the developer asks to parallelize work, run tasks side by side, or when tasks/ has 2+ unblocked tasks on disjoint files.
---

# Parallel agents with git worktrees (Wave workflow)

Run independent tasks side by side in isolated git worktrees so agents can edit, build, and test simultaneously without conflicts.

## When to use it

Use it when:
- An approved task file (`tasks/NNNN-<slug>.md`) has 2 or more unchecked tasks whose `Depends on:` tasks are all done.
- Their `Files:` lists **do not overlap**.
- Each task can be verified on its own (`Done when:` does not require the other parallel tasks).

Do **not** use it when:
- Tasks depend on an unfinished task (`Depends on:`). Run foundation tasks first.
- Two tasks edit the same file, shared barrel/index, route table, lockfile, or database migration.
- Only 1 task is ready, or the overhead of worktree setup exceeds the task size.

## 1. Plan the wave & freeze contracts

1. Open `tasks/NNNN-<slug>.md` and `plans/NNNN-<slug>.md`.
2. Collect all unchecked tasks whose `Depends on:` are satisfied (current **Wave**).
3. Check `Files:` for every candidate task:
   - Ensure zero file overlap between tasks in the same wave.
   - Reserve shared files (`tasks/`, `AGENTS.md`, lockfiles, barrel `index.*`, route tables, global config) for the coordinator or a post-wave integration task—never assign them to two parallel workers.
   - If multiple tasks share new types/interfaces/APIs, ensure the foundation task defining those contracts is already merged before spawning the wave.
4. Cap concurrency at **3–4 workers per wave** (for bigger waves, split into sub-waves).
5. Announce the wave plan to the developer before spawning: which tasks run in this wave, their branches/worktrees, and which tasks wait for the next wave.

## 2. Create isolated worktrees

Start from a clean, up-to-date base branch:

```bash
git status            # must be clean
git switch main       # or master / the feature base branch
git pull
```

Naming: branch `task/NNNN-T<n>-<short-name>`, folder `../<repo>-wt/NNNN-T<n>`
(outside the repo so worktrees never nest or get committed).

```bash
git worktree add -b task/0001-T2-login-form ../<repo>-wt/0001-T2 main
git worktree add -b task/0001-T3-session-api ../<repo>-wt/0001-T3 main
git worktree list
```

Environment isolation:
- Install dependencies inside each worktree if needed (e.g., `npm ci` / `pnpm install` / `uv sync`).
- Do **not** copy `.env` or secrets between folders unless the developer explicitly says to.
- Assign unique ports, local DB names/schemas, and `agent-browser --session NNNN-T<n>` names so parallel tests never collide.

## 3. Dispatch workers with a strict brief

Spawn one `task-runner` agent per worktree in **Parallel / Worktree Mode** (or use the Agent tool with `isolation: "worktree"`). Include all five items in every brief:

1. **Worktree & branch:** Exact worktree path and branch name; never touch files outside it.
2. **Single task:** Task ID, title, `Files:` allowlist, and `"Done when"` check from `tasks/`.
3. **Plan context:** The relevant section/decisions from `plans/NNNN-<slug>.md`.
4. **Scope & conflict fence:**
   - Edit **only** files in your `Files:` allowlist (plus new test files scoped to your task).
   - **Never** edit `tasks/`, `AGENTS.md`, lockfiles, or another task's files.
   - If you discover you must edit a file outside your allowlist or the code disagrees with the plan, **stop immediately and report**—do not improvise across boundaries.
   - Commit on your `task/...` branch when done; do not push or merge.
5. **Required return format:** Ask each worker to return:
   - `Task ID` & `Branch` & `Commit Hash`
   - `Files Changed`
   - `Verification` (exact command run + observed pass/fail output)
   - `Notes / Drift` (any blockers, assumptions, or follow-ups for integration)

Example brief:

> Work only in `../<repo>-wt/0001-T2` on branch `task/0001-T2-login-form` (Worktree Mode).
> Task T2 from `tasks/0001-user-login.md`: build the login form.
> Files allowlist: `src/components/LoginForm.tsx`, `src/components/LoginForm.test.tsx`.
> Done when: `npm test LoginForm` passes.
> Do NOT edit `tasks/`, `AGENTS.md`, or any file outside your allowlist; stop and report if needed.
> Commit on your branch when done (do not push or merge). Return: Task ID, Branch, Commit Hash, Files Changed, Verification output, and Notes.

## 4. Diff audit & sequential merge queue

When workers finish:

1. **Scope & evidence audit (before merging):**
   - Check each worker's `"Done when"` output is fresh and passing.
   - Inspect changed files: `git diff --stat main..task/0001-T2-login-form` and `git -C ../<repo>-wt/0001-T2 diff main`.
   - Reject or fix any out-of-scope edits before merging.
2. **Merge one branch at a time into the base branch:**
   ```bash
   git switch main
   git merge --no-ff task/0001-T2-login-form
   ```
   - Run the task check (or quick smoke test) after each merge.
   - If a later branch conflicts, rebase it onto the updated base (`git -C ../<repo>-wt/0001-T3 rebase main`), re-run its `"Done when"` check, and then merge `--no-ff`.
3. **Post-wave integration gate (mandatory):**
   - Once the entire wave is merged, run the **full relevant test suite / build / lint** (and `agent-browser` if UI changed) to catch cross-module integration issues that individual branches couldn't see.
   - Run `requesting-code-review` on the combined wave diff if non-trivial.
4. **Coordinator-only state updates (once per wave):**
   - Tick all completed wave tasks in `tasks/NNNN-<slug>.md` with one-line notes + commit hashes.
   - Update `AGENTS.md` (if present) once for any added/moved/deleted files across the wave.

Do not push or open a PR unless the developer asks.

## 5. Clean up & advance to next wave

1. Remove merged worktrees and delete merged task branches:
   ```bash
   git worktree remove ../<repo>-wt/0001-T2
   git branch -d task/0001-T2-login-form     # only after it is merged
   git worktree prune
   ```
   Never delete a worktree or branch with unmerged commits without asking the developer.
2. Re-check `tasks/NNNN-<slug>.md` for newly unblocked tasks and repeat from Step 1 for the next wave (or run the final integration task).

## Checklist

- [ ] Wave tasks have satisfied `Depends on:` and strictly disjoint `Files:`
- [ ] Shared contracts/migrations landed before the wave; shared files reserved for coordinator/integration
- [ ] Base branch clean and up to date; worktrees created outside repo (`../<repo>-wt/...`)
- [ ] Each worker briefed with Worktree Mode, `Files:` allowlist, no `tasks/`/`AGENTS.md` edits, and structured report
- [ ] Diff-audited and merged one branch at a time (`--no-ff`)
- [ ] Full post-wave integration tests + review passed before updating `tasks/` and `AGENTS.md`
- [ ] Worktrees removed, merged branches deleted, `git worktree prune` run
