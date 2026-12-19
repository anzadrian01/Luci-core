---
name: unity-team-project
description: How OFFIC8 agents split one hard Unity project between them, hand work over with clear contracts, and merge it into one project the owner can open.
version: 1.0.0
owner_agent: secretary, architect, developer, inspector, social
tags: unity, game-development, multi-agent
---

# Unity Team Project (multi-agent)

A hard Unity project is too big for one turn. Split it, give each part to the agent whose skills fit, and pass real files between steps.

## Roles
| Step | Agent | Delivers |
|---|---|---|
| 1. Brief | Secretary | Goal, scope, deadline, what "done" means, which assets exist (e.g. the uploaded POLYGON Office package). |
| 2. Architecture | Architect | Design note, scene list, file tree, class list with responsibilities and public methods, data (ScriptableObjects), package list. This is the contract. |
| 3. Code | Developer | Every C# file from the contract, Editor setup script, manifest additions. Splits into several tasks when there are more than ~8 files. |
| 4. Art and audio | Social Media | Asset list mapped to existing packs, prompts for missing sprites/icons/sounds, UI text. No code. |
| 5. Review | Inspector | Runs the `unity-review` checklist on the code and contract; returns PASS or a numbered fix list. |
| 6. Fix | Developer | Fixes only the Inspector's numbered items. |
| 7. Package | Developer | `create_project_zip` with `Assets/_Project`, README and setup steps. |
| 8. Report | Secretary | What was built, what the owner must do in Unity, open risks. |

## Handoff contract (put this in every handoff's instructions)
- Project name and the step number.
- The Architect's file tree and class list, copied in full (do not summarize it).
- The exact files expected back, by path.
- Skills to open: pass `skills: ["skill-unity-game-development", "skill-unity-team-project"]` (Inspector: `skill-unity-review`).
- What the earlier steps returned, pasted, not paraphrased.

## Rules
- Nobody changes the contract silently. If a step needs a change, it says so at the top of its result, and the Secretary decides.
- Each agent does only its own step; use `send_task_to_agent` for the rest.
- A colleague's skill can be read with `read_skill` to understand their part, but the work stays theirs.
- Never report the project as tested in Unity. Report it as "ready to open" with the owner's checklist.
