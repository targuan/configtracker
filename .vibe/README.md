# .vibe — project memory

This directory lets coding agents (human or AI) reconstruct **how this project was
created**, **why** key decisions were made, and **how to work** on each part of the code.

## Contents

| Path | Purpose |
| ---- | ------- |
| [`project-log.md`](project-log.md) | Bootstrap log: how the project was created, step by step. |
| [`adr/`](adr/) | Architecture Decision Records. New decisions get a new numbered ADR; never rewrite old ones, supersede them. |
| [`skills/backend-django.md`](skills/backend-django.md) | Skill: conventions, commands, and test requirements for the Django/DRF backend. |
| [`skills/frontend-angular.md`](skills/frontend-angular.md) | Skill: conventions, commands, and test requirements for the Angular frontend. |

## Workflow

- Before starting non-trivial work, read `project-log.md` and the skill matching the
  area you are changing.
- When you make a significant architecture decision, add an ADR in `adr/`
  (`0003-<slug>.md`, etc.) using the same format as existing entries.
- When you bootstrap or substantially restructure the project, append to `project-log.md`.
- The root [`AGENTS.md`](../AGENTS.md) summarizes the rules every agent must follow.
