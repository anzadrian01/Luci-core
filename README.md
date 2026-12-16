# LUCI Core

A standalone Cloudflare Worker for LUCI's reusable knowledge and multi-model skill execution. It is intentionally separate from the main LUCI application Worker.

## Responsibilities

- Own the repository-backed skill library and knowledge catalog.
- Keep the folders `knowledge/skill`, `knowledge/faq`, `knowledge/wiki`, `knowledge/index`, `knowledge/structure`, and `knowledge/recent-instructions` separate.
- Sync curated repository documents into the shared `luci-id` knowledge D1 database.
- Expose protected knowledge and skill APIs to LUCI.
- Run two or three AI providers in parallel, or use two reviewers plus a third synthesizer.
- Never execute scripts contained in a skill. Skills are instructions and reference material for model calls only.

## Architecture

`offic8luci` remains LUCI's front door and operational application. `luci-core` is an independently deployed Worker. The main Worker should call it through a Cloudflare Service Binding named `LUCI_CORE`; this avoids requiring a public Worker URL. A bearer secret (`LUCI_CORE_TOKEN`) protects the Core API.

The Core Worker binds only to the existing knowledge database through `KNOWLEDGE_DB`. It does not bind to or modify LUCI's operational databases.

## API

- `GET /healthz` — public health check only.
- `GET /test` — standalone browser test bench; enter the Core token manually to test protected knowledge and two-provider skill execution.
- `GET /v1/status` — configured provider and knowledge status.
- `GET /v1/skills` and `GET /v1/skills/:slug`.
- `POST /v1/skills/run` — execute one skill using two or three selected AI providers.
- `POST /v1/ai/panel` — parallel independent model responses (2–3).
- `POST /v1/ai/consensus` — two reviewers in parallel, then a third synthesis model.
- `POST /v1/knowledge/sync` — sync repository Markdown into D1.
- `GET /v1/knowledge/items`, `POST /v1/knowledge/items`, `GET /v1/knowledge/items/:slug`, `PUT /v1/knowledge/items/:slug`, `DELETE /v1/knowledge/items/:slug`.
- `GET /v1/knowledge/search?q=...`.
- `GET /v1/knowledge/items/:slug/revisions` and `GET /v1/knowledge/items/:slug/revisions/:revisionId` — revision history and snapshots.
- `POST /v1/knowledge/items/:slug/revisions/:revisionId/approve|reject|restore` — review or restore revisions. Protected identity and permanent-instruction changes require explicit owner approval.

All `/v1/*` endpoints require `Authorization: Bearer <LUCI_CORE_TOKEN>`.

## Revision management

Identity and permanent instructions are protected records (`luci-identity` and `permanent-instructions`). Their proposed changes are stored with before/after snapshots and remain pending until Adrian explicitly approves the exact revision. Rejection leaves the active version unchanged. Restoring a prior version creates a new revision. Deletion is a soft archive, never a physical removal of revision history. See `knowledge/wiki/IDENTITY-AND-INSTRUCTION-REVISIONS.md` for the full contract. The revision API is integrated with the `/instructions` management page in `anzadrian01/Offic8Luci`. Both Workers must be deployed for the page to become usable. Excel `.xlsx` import/export remains a separate follow-up; it must use the same revision workflow and cannot bypass protected-record approval.

## Providers

Supported providers: Cloudflare AI Gateway, plus direct Groq, OpenAI, Anthropic, Gemini, Mistral, DeepSeek, OpenRouter, and Hugging Face Router. Each provider key is configured as a Worker secret, never committed to Git. Calls run concurrently with per-provider timeouts and return separate provider results; no provider is silently substituted.

## Setup

1. Connect the `luci-core` Worker to this GitHub repository using Cloudflare Workers Builds, tracking `main`.
2. Set the Worker secret `LUCI_CORE_TOKEN`. Add only the provider API secrets LUCI intends to use.
3. Bind the existing D1 database `luci-id` as `KNOWLEDGE_DB`.
4. Apply `migrations/0001_knowledge_base.sql` only if the target database does not already have the knowledge tables; apply later numbered migrations to an existing database. `0002_knowledge_item_revisions.sql` adds protected revision history.
5. Deploy from the repository, then call `POST /v1/knowledge/sync` with the bearer token.
6. Add a Service Binding from `offic8luci` to Worker `luci-core`, binding name `LUCI_CORE`, and configure the same token as `LUCI_CORE_TOKEN` on the main Worker.

## Security boundaries

- Provider keys and Core token are Worker secrets only.
- Knowledge writes and all AI requests require the Core bearer token.
- CORS is not opened to arbitrary browser origins.
- Imported skill scripts are not run. No shell, eval, dynamic imports, or arbitrary code execution is provided.
- Skill content is bounded before it is passed into model prompts.


## Provider secret names

Add at least two of the following provider secrets to the `luci-core` Worker to use multi-AI calls. Add a third if you want the reviewer-plus-synthesizer mode.

- `CF_AI_GATEWAY_TOKEN` (Cloudflare AI Gateway; account and gateway ID are non-secret Worker variables)\n- `GROQ_API_KEY`
- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `GEMINI_API_KEY`
- `MISTRAL_API_KEY`
- `DEEPSEEK_API_KEY`
- `OPENROUTER_API_KEY`
- `HF_TOKEN`

The same `LUCI_CORE_TOKEN` value must be added as a secret to both `luci-core` and `offic8luci`. It authenticates calls across the private Worker Service Binding. Do not commit it to this repository or include it in browser code.

## Main LUCI proxy routes

After the `LUCI_CORE` Service Binding and matching secret are configured on the main Worker, authenticated main-LUCI sessions can call:

- `GET /api/core/status`
- `GET /api/core/skills`
- `POST /api/core/skills/run`
- `POST /api/core/ai/panel`
- `POST /api/core/ai/consensus`
- `GET /api/core/knowledge/search?q=...`
- `GET/POST /api/core/knowledge/items`
- `GET/PUT/DELETE /api/core/knowledge/items/:slug`

The existing legacy `/api/skills` and `/api/skills/run` routes are retained unchanged for compatibility.
