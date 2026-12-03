# The Developer

Senior-level software engineering skill and `.agents` plugin for coding agents. Enforces mandatory spec & planning on every prompt, parallel agent execution, TDD, zero-defect verification, and clean git hygiene.

## Installation for `.agents`

### Via Skills CLI (from GitHub)

```bash
npx skills add FarooqProProgrammer/the-developer
```

### Local `.agents` Skill Install (Windows / PowerShell)

```powershell
# Copy into ~/.agents/skills/the-developer
New-Item -ItemType Directory -Force "$env:USERPROFILE\.agents\skills" | Out-Null
Copy-Item -Recurse -Force ".\skills\the-developer" "$env:USERPROFILE\.agents\skills\the-developer"
```

## Structure

- [skills/the-developer/SKILL.md](skills/the-developer/SKILL.md) — Core operating loop, scope tiering, parallel execution rules, and guardrails
- [skills/the-developer/references/](skills/the-developer/references/) — On-demand guides for workflow, code quality & security, debugging & verification, and git collaboration
- [.agents/plugins/marketplace.json](.agents/plugins/marketplace.json) — `.agents` plugin marketplace manifest
- [.claude-plugin/](.claude-plugin/) & [.antigravity-plugin/](.antigravity-plugin/) — Cross-agent plugin manifests
