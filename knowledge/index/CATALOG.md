# LUCI Knowledge Catalog

## Top-level collections

- `skill/`: task-specific instructions, organized into separate `skill-<category>` folders.
- `faq/`: short answers to recurring questions and product behavior.
- `wiki/`: longer technical and operating reference pages.
  - `ARCHITECTURE.md`: Core Worker responsibilities and boundaries.
  - `KNOWLEDGE-SYSTEM.md`: the `luci-id` knowledge domains, repository sync, retrieval behavior and LUCI operating rules.
  - `PERMANENT-INSTRUCTIONS.md`: standing policy for saving and applying durable instructions, including approval and revision safeguards.
  - `IDENTITY-AND-INSTRUCTION-REVISIONS.md`: revision lifecycle, owner approval, rollback, deletion/archive, API, and future Excel import/export contract.
- `index/`: catalog and lookup documents that help route requests.
- `structure/`: governance, naming and metadata rules for the knowledge system.
- `recent-instructions/`: dated, version-controlled summaries of the latest user-approved operating instructions.

## Initial skills

- `skill-coding`: code inspection, safe changes, testing and deployment reporting.
  - `vercel-react-best-practices`: Vercel React/Next.js performance guidance; upstream source `vercel-labs/agent-skills`, MIT.
- `skill-office`: documents, spreadsheets, email and office work.
- `skill-research`: source discovery, date comparison and fact verification.
- `skill-social-media`: content planning and publishing review.
- `skill-business`: business operations and decision support.
- `skill-secretary`: delegation, coordination and synthesis.
- `skill-video`: video creation and production workflows.
  - `make-the-film`: end-to-end short-film and motion-piece workflow with original rendering, synchronized picture and sound, workprint review and delivery verification; upstream source `JamesDimachkie/make-the-film`, Apache-2.0. Includes `TOOLING.md` for rendering, GPU and FFmpeg reference.
- `skill-unity`: Unity game and app projects for OFFIC8 agents (each `SKILL.md` names its `owner_agent`, which OFFIC8 uses to copy it to the right agents).
  - `unity-game-development`: Unity 6 / URP project files, C# rules, Editor setup scripts, no fake `.meta`/scene YAML (Developer, Architect).
  - `unity-team-project`: splitting one hard Unity project across Secretary, Architect, Developer, Social Media and Inspector with a file contract (multi-agent).
  - `unity-review`: Inspector checklist for Unity code before the owner opens it.

New skill groups should be added as separate folders with their own `SKILL.md` and `manifest.json`.
