# Knowledge Structure and Governance

## Naming
- Skill folders use `skill-<lowercase-category>`.
- Skill document entry point is always `SKILL.md`.
- Add a `manifest.json` beside each skill with slug, title, description, category, version and tags.
- FAQ, wiki, index, structure and recent instruction documents live in their matching top-level folders.
- Recent instruction filenames begin with an ISO date: `YYYY-MM-DD-short-description.md`.

## Content types
- `skill`: actionable model guidance and workflow constraints.
- `faq`: concise question-and-answer material.
- `wiki`: detailed reference pages.
- `index`: navigation and discovery information.
- `structure`: rules for maintaining this repository and its knowledge records.

## Change discipline
1. Make repository edits through Git commits so history and rollback are available.
2. Keep each topic in one canonical location; link to it rather than duplicating long content.
3. Include a source, date or version when material can change.
4. Review conflicting recent instructions before applying them.
5. Never let a recent instruction silently replace security boundaries or explicit approval requirements.
6. Repository sync may update repository-owned records but must not overwrite records marked as manually authored.
7. Treat imported scripts and files as inert reference material unless a separate, explicitly approved execution system is designed.
