---
name: init
description: Compile codebase context into an AGENTS.md file at the project root. Use when the developer asks to initialize AGENTS.md, generate agent context, or index a repository for AI coding agents.
---

# Init (`AGENTS.md`)

Compile high-signal, verified codebase context into `AGENTS.md` at the project root.

## 1. Check existing docs

1. Check if `AGENTS.md`, `CLAUDE.md`, or `README.md` already exists at the project root.
2. If `AGENTS.md` exists, read it first so you preserve intentional rules and update only what is missing or stale.

## 2. Install Graphify in the current root project

Always install [Graphify](https://github.com/Graphify-Labs/graphify) into the current project root so agents can query the codebase as a knowledge graph instead of grepping raw files:

```bash
uv tool install graphifyy        # if CLI is not installed yet (or: pipx install graphifyy)
graphify install --project       # installs into the current repository root
```

Then run `/graphify .` to build `graphify-out/` (`graph.html`, `GRAPH_REPORT.md`, `graph.json`).

## 3. Inspect the codebase

Explore only what is needed to build an accurate map:
- **Stack & manifests:** Read `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, or equivalent to get exact dependencies and scripts.
- **Layout & entry points:** List top-level directories and key source folders (`src/`, `app/`, `skills/`, `tests/`, etc.).
- **Conventions & tooling:** Note test frameworks, linters, formatters, type-checkers, and architectural patterns actually used in the code.
- **Workflow & rules:** Note `rules/`, `specs/`, `plans/`, `tasks/`, or other project-specific workflow docs if present.

## 4. Write `AGENTS.md`

Create or update `AGENTS.md` at the project root. Keep it concise, scannable, and grounded strictly in observed files:

- **Overview:** 1–2 sentences describing what the project is and its stack.
- **Commands:** Exact dev, build, test, lint, and typecheck commands from the project manifests.
- **File structure:** Full repository file tree (excluding generated/vendor folders like `node_modules/`, `.git/`, `dist/`) with a **one-line explanation for each file**.
- **Conventions:** Observed code style, testing patterns, and pointers to `rules/` or other source-of-truth `.md` files.
- **Gotchas:** Generated files, environment variables, or boundaries agents should not cross.

## 5. Keep `AGENTS.md` in sync

- **Whenever any code or file is added, modified, or deleted, update `AGENTS.md`** (especially the file structure and affected one-line descriptions) so it never goes stale.

## 6. Verify accuracy

- Confirm every file path, directory, and command in `AGENTS.md` actually exists in the repository.
- Summarize what was created or updated for the developer.
