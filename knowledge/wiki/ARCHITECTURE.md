# LUCI Core Architecture

## Two-Worker boundary

The main LUCI application Worker remains responsible for the user-facing interface, operational workflows, account integrations and task records. The separate `luci-core` Worker owns the reusable skill catalog, knowledge APIs and multi-provider AI orchestration.

The main Worker should call Core through a Cloudflare Service Binding named `LUCI_CORE`. Core requests carry a dedicated bearer token. The Core Worker does not need a public browser-facing endpoint for internal LUCI calls.

## Knowledge source of truth

Curated Markdown files in this repository are the version-controlled source of truth. The sync endpoint copies the selected repository documents into the shared knowledge D1 store and creates retrieval chunks. Manually authored D1 items are not overwritten by repository sync.

## AI orchestration

- Parallel panel: two or three providers receive the same prompt concurrently.
- Consensus: two providers review concurrently; a third provider synthesizes both responses afterward.
- Provider errors are returned per provider.
- Each provider has its own secret binding and request timeout.
- Models are selected explicitly by the calling application; Core does not substitute another provider.

## Security

All `/v1` routes require a Core bearer token. Provider API keys remain Worker secrets. Skill content is bounded before being included in a model prompt. This service does not evaluate scripts or grant shell access.
