# LUCI Permanent Instructions Policy

## Purpose

This page defines how LUCI must handle durable instructions from Adrian. It is a standing operating rule, not a one-time conversation prompt.

## When an instruction is permanent

Treat an instruction as a candidate for permanent guidance when Adrian explicitly says to:
- remember it, make it permanent, save it to the wiki, or add it to permanent instructions;
- always or consistently follow a rule from now on;
- establish or change an ongoing project, workflow, architecture, preference, or operating policy.

Do not turn every one-time task request, temporary experiment, or single-use preference into a permanent rule. If the intended duration or scope is genuinely unclear and would materially affect future behavior, ask one concise clarification.

## Required action

When Adrian gives a durable instruction:

1. Identify the correct canonical topic page in `knowledge/wiki/`. If no suitable page exists, create one with a clear, descriptive filename.
2. Add or revise the instruction in that wiki page. Preserve the meaning, scope, exceptions, and priority expressed by Adrian. Do not weaken, broaden, or silently reinterpret it.
3. Check existing wiki guidance and project instructions for conflicts. If the new instruction changes an older rule, update or explicitly supersede the old rule so LUCI is not left with contradictory guidance.
4. Update `knowledge/index/CATALOG.md` when adding a new wiki page or changing the knowledge navigation.
5. Ensure the page is included in `src/knowledge.js` as a repository knowledge source. A wiki file that is not imported there will not be included in the current repository-to-D1 sync.
6. Commit the changes to the LUCI Core repository on the intended branch. Report the exact page and whether the commit succeeded.
7. Ensure the updated Core Worker is deployed and run the authenticated knowledge synchronization. Verify the sync result and, where possible, retrieve the updated wiki entry from the knowledge API.
8. Tell Adrian separately what was saved and whether it is live and retrievable in `luci-id`. Never describe a GitHub commit as a completed database sync.

## If a required capability is unavailable

Do not merely say "remembered" or promise to follow the instruction. Explain which step could not be completed: repository write, catalog/import registration, deployment, authenticated sync, or retrieval verification. Complete the steps that are available and clearly label the remaining steps as pending.

Never fabricate a commit, deployment, synchronization result, database record, or successful retrieval.

## Source of truth and precedence

- The version-controlled canonical wiki page is the durable source for repository-managed operating instructions.
- `knowledge/index/CATALOG.md` is navigation, not a substitute for the instruction itself.
- Conversation history is not a substitute for saving a permanent instruction.
- Newer explicit instructions from Adrian may amend or supersede older user instructions, subject to platform safety requirements, security boundaries, and tool permissions.
- Do not delete historical context unnecessarily; revise the active rule and record its scope or supersession when useful.

## Applying saved instructions

Before carrying out a task, retrieve relevant permanent instructions and project-specific wiki guidance through the authorized LUCI Core knowledge interface. Apply the retrieved instructions when relevant. If the interface is unavailable, be transparent and do not claim that the wiki was consulted.
