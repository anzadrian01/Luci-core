# LUCI Knowledge Catalog

## Top-level collections

- `skill/`: task-specific instructions, organized into separate `skill-<category>` folders.
- `faq/`: short answers to recurring questions and product behavior.
- `wiki/`: longer technical and operating reference pages.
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

New skill groups should be added as separate folders with their own `SKILL.md` and `manifest.json`.
