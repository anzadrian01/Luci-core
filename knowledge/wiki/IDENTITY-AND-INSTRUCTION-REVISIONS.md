# Identity and Permanent Instruction Revision System

## Scope

LUCI Core maintains revision history for knowledge records. Two protected records have mandatory owner approval before a change becomes active:

- \`luci-identity\` — LUCI's identity, role, personality, authority, responsibilities, communication style, and boundaries.
- \`permanent-instructions\` — standing operating instructions and durable rules.

These slugs are reserved for protected records. A record can also be protected by setting \`metadata.protected_core=true\`.

## Revision lifecycle

1. LUCI creates a proposed revision with a reason and a complete after-snapshot.
2. Core stores the before/after snapshots in \`knowledge_item_revisions\`.
3. Protected records enter \`pending_approval\`; the currently active record remains unchanged.
4. Adrian reviews the exact before/after content and approves or rejects it.
5. Approval activates the new snapshot and marks the previous active revision as superseded. Rejection leaves the active record unchanged.
6. Restoring an older revision creates a new revision. It never rewinds or deletes the revision log.

Non-protected knowledge edits are applied immediately but still create revision history.

## Deletion and recovery

- Deletion is a revision operation, not a physical row deletion.
- Deleting a protected record requires owner approval.
- Approval archives the knowledge item; revision history remains.
- A previous content revision can be restored as a new revision.
- A deletion snapshot cannot itself be restored; create a new record from the desired content instead.
- Revision history is append-oriented. Do not delete historical revision rows as part of normal management.

## API

All endpoints are under \`/v1/\` and require the LUCI Core bearer token.

- \`POST /v1/knowledge/items\` — create a record through the revision workflow.
- \`PUT /v1/knowledge/items/:slug\` — propose or apply an update through the revision workflow.
- \`DELETE /v1/knowledge/items/:slug\` — create a deletion revision; protected records remain pending.
- \`GET /v1/knowledge/items/:slug/revisions\` — list revisions with before/after snapshots.
- \`GET /v1/knowledge/items/:slug/revisions/:revisionId\` — retrieve one revision.
- \`POST /v1/knowledge/items/:slug/revisions/:revisionId/approve\` — approve a pending revision. The request must include \`confirmation: "APPROVE"\` after Adrian has explicitly approved that exact revision.
- \`POST /v1/knowledge/items/:slug/revisions/:revisionId/reject\` — reject a pending revision.
- \`POST /v1/knowledge/items/:slug/revisions/:revisionId/restore\` — create a new revision from a previous snapshot.

Approval is an owner decision, not an AI inference. LUCI may prepare and explain a proposal but must not send the approval request on Adrian's behalf without his explicit confirmation.

## Storage and synchronization

The D1 table \`knowledge_item_revisions\` stores revision numbers, operations, states, before/after snapshots, reasons, actors, and review timestamps.

When a record is edited through the revision manager, it becomes a manually managed D1 record. Repository sync deliberately skips manual records so a later sync cannot silently undo an approved revision. The active manually managed D1 record is therefore the live version; the checked-in Markdown file remains its repository baseline until a separately approved repository update is made.

Do not claim a GitHub file was updated, exported, deployed, or synchronized unless that operation actually succeeded.

## Management interface requirements

The LUCI user interface must provide:

- Separate Identity and Permanent Instructions sections.
- Current active content and version.
- Pending revisions with readable before/after comparison and change reason.
- Approve and Reject controls that require Adrian's explicit action.
- Full revision history with author and timestamps.
- Restore action that creates a new revision.
- Soft-delete/archive behavior with confirmation.
- Clear status showing whether a change is pending, active, rejected, or superseded.

The API is the backend contract. A UI must not expose approval as an automatic side effect of saving a draft.

## Excel import and export

Excel import/export is a separate presentation/backup feature and must use the same revision workflow. Imports must preview records, validate stable slugs, detect duplicates/conflicts, and create proposed revisions. Import must never bypass approval for protected records. Export should include stable slug, kind, title, content, active version, revision state, and timestamps. Never import an old workbook by blindly replacing the entire database.
