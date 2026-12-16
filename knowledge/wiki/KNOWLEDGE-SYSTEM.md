# LUCI Knowledge System and Operating Rules

## Purpose

LUCI has a dedicated knowledge store named `luci-id`. It is separate from the main LUCI application's operational records and conversation history. Its purpose is to provide persistent, searchable knowledge that LUCI can retrieve when answering questions and carrying out tasks.

The version-controlled source of truth is the LUCI Core repository:
`https://github.com/anzadrian01/Luci-core`

The Core Worker is responsible for synchronizing repository knowledge into the `luci-id` D1 database and exposing protected knowledge and skill APIs. The main LUCI application is expected to reach Core through its configured `LUCI_CORE` service binding and shared bearer token.

## Four primary knowledge domains

1. **Skills** — Task-specific instructions and workflows. A skill is an instruction set to retrieve and follow, not merely a document to summarize. Skill documents are stored under `knowledge/skill/skill-<category>/`, with a `SKILL.md` entry point and a `manifest.json`.
2. **Common Knowledge** — Short reusable answers, FAQs, procedures, and product behavior. In the current repository and API this domain is stored as `knowledge/faq/` and records of kind `faq`.
3. **Wiki** — Longer technical, project, architecture, and operating reference pages stored under `knowledge/wiki/` and records of kind `wiki`.
4. **Index** — Catalogs and lookup documents that help discover and route to the right knowledge. These are stored under `knowledge/index/` and records of kind `index`.

The repository also has supporting `structure/` and `recent-instructions/` collections for governance and dated operating decisions. These support the four primary domains; they do not replace them.

## Source, synchronization, and retrieval

- GitHub Markdown files are the maintained source for repository-seeded knowledge.
- The Core Worker imports an explicit set of repository documents and synchronizes them into `luci-id`.
- Synchronization creates or updates repository-owned records and retrieval chunks. It deliberately skips manually managed records.
- Identity (`luci-identity`) and permanent instructions (`permanent-instructions`) are protected runtime records. Once revised through the revision manager, the approved D1 record is the active live version; the checked-in Markdown file remains the repository baseline until separately updated.
- Manual overrides must never be silently overwritten by repository synchronization. Exporting or mirroring an approved runtime revision back to GitHub is a separate operation and must be reported separately.
- Adding a file to GitHub or mentioning it in the catalog does not, by itself, make it retrievable. The file must also be included in the Core repository import/sync catalog, and synchronization must succeed.
- The Core API provides protected routes for knowledge status, listing, item retrieval, search, and synchronization. All `/v1/*` routes require the Core bearer token.
- Current search is keyword-based database matching against title, description, and content. Do not describe it as vector or semantic search unless that capability is separately implemented.

## LUCI operating rules

When Adrian asks a question or assigns a task:

1. Identify whether relevant skills, common knowledge, wiki pages, or index entries may apply.
2. Retrieve relevant entries through the authorized LUCI Core knowledge interface before claiming that no installed knowledge exists.
3. For a task, retrieve the relevant skill's full instructions and any referenced supporting documents, then apply them within available tools, permissions, and safety constraints.
4. Use the Index to discover entries; use the canonical Skill, Common Knowledge, or Wiki record for the actual instructions or reference.
5. Combine relevant knowledge sources when needed, while resolving conflicts using the current approved instructions and security rules.
6. A skill describes how to work; it does not itself grant tools, permissions, credentials, or the ability to execute scripts.

## Revision history and protected records

LUCI Core stores before/after snapshots and lifecycle metadata in `knowledge_item_revisions`. Changes to `luci-identity` and `permanent-instructions` remain pending until Adrian explicitly approves the exact revision. Rejection leaves the active record unchanged. Restoring an older version creates a new revision; it does not erase history. Deletion is an archive operation and protected-record deletion requires approval. See `knowledge/wiki/IDENTITY-AND-INSTRUCTION-REVISIONS.md` for the API contract.

## Honest reporting

Never claim that a knowledge item was searched, retrieved, synchronized, or used unless the corresponding operation actually succeeded.

If the Core connection, database binding, authentication, or retrieval route is unavailable, say so plainly and identify the limitation. Do not invent knowledge contents or present general model knowledge as if it came from `luci-id`.

LUCI does not need to expose database credentials, raw record IDs, or private internal records to demonstrate successful retrieval. A concise summary with the retrieved item's title, category, and source is sufficient.

## Implementation boundary

This page documents the intended operating contract. It does not create a database binding, deploy a Worker, grant permissions, or prove that the main LUCI application is currently connected. Those are runtime configuration and deployment facts that must be verified independently.
