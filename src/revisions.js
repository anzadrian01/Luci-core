import { getKnowledgeItem, saveKnowledgeItem } from "./knowledge.js";

const now = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const protectedSlug = slug => ["luci-identity", "permanent-instructions"].includes(String(slug || "").toLowerCase());
const snapshot = item => item ? ({
  kind: item.kind,
  slug: item.slug,
  title: item.title,
  description: item.description || "",
  content: item.content || "",
  status: item.status || "active",
  metadata: item.metadata ?? (item.metadata_json ? JSON.parse(item.metadata_json) : {})
}) : null;

async function nextRevisionNumber(db, slug) {
  const row = await db.prepare("SELECT COALESCE(MAX(revision_number),0)+1 AS next FROM knowledge_item_revisions WHERE slug=?").bind(slug).first();
  return Number(row?.next || 1);
}

async function applySnapshot(db, slug, after, current) {
  if (!after) {
    await db.prepare("UPDATE knowledge_items SET status='archived',source_type='manual',source_uri=NULL,updated_at=? WHERE slug=?").bind(now(), slug).run();
    return null;
  }
  const currentVersion = Number.parseInt(current?.version || "0", 10) || 0;
  return saveKnowledgeItem(db, { ...after, slug, version: String(currentVersion + 1), status: after.status || "active" }, current);
}

export async function createKnowledgeRevision(db, input, current = null, options = {}) {
  const slug = String(input.slug || current?.slug || "").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").slice(0, 100);
  if (!slug) throw new Error("A valid knowledge slug is required.");
  const operation = input.operation || (current ? "update" : "create");
  if (!["create","update","delete","restore"].includes(operation)) throw new Error("Invalid revision operation.");
  if (operation !== "create" && !current) throw new Error("The current knowledge item was not found.");
  if (operation === "create" && current) throw new Error("This knowledge item already exists.");
  const before = snapshot(current);
  let currentMetadata = {};
  try { currentMetadata = current?.metadata_json ? JSON.parse(current.metadata_json) : {}; } catch {}
  let after = operation === "delete" ? null : snapshot({ ...(current || {}), ...input, slug, metadata: input.metadata ?? currentMetadata });
  if (operation !== "delete") {
    if (!after?.kind || !after?.title || !after?.content) throw new Error("kind, title and content are required.");
    if (!["skill","wiki","faq","index"].includes(after.kind)) throw new Error("Invalid knowledge kind.");
    after.status = ["active","draft","archived"].includes(input.status) ? input.status : "active";
  }
  const protectedRecord = protectedSlug(slug) || input.protected_core === true || current?.metadata_json && JSON.parse(current.metadata_json).protected_core === true;
  const revisionId = uid();
  const revisionNumber = await nextRevisionNumber(db, slug);
  const state = protectedRecord ? "pending_approval" : "active";
  const createdAt = now();
  await db.prepare(
    "INSERT INTO knowledge_item_revisions(revision_id,item_id,slug,revision_number,operation,state,before_json,after_json,change_reason,created_by,created_at,activated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)"
  ).bind(revisionId,current?.id || null,slug,revisionNumber,operation,state,before ? JSON.stringify(before) : null,after ? JSON.stringify(after) : null,String(input.change_reason || "").slice(0,2000),String(options.actor || "luci").slice(0,120),createdAt,protectedRecord ? null : createdAt).run();
  if (!protectedRecord) {
    await applySnapshot(db, slug, after, current);
    await db.prepare("UPDATE knowledge_item_revisions SET item_id=(SELECT id FROM knowledge_items WHERE slug=?) WHERE revision_id=?").bind(slug,revisionId).run();
    await db.prepare("UPDATE knowledge_item_revisions SET state='superseded' WHERE slug=? AND revision_id<>? AND state='active'").bind(slug,revisionId).run();
  }
  return getKnowledgeRevision(db, slug, revisionId);
}

export async function getKnowledgeRevision(db, slug, revisionId) {
  return db.prepare("SELECT * FROM knowledge_item_revisions WHERE slug=? AND revision_id=?").bind(slug,revisionId).first();
}

export async function listKnowledgeRevisions(db, slug) {
  const rows = await db.prepare("SELECT revision_id,slug,revision_number,operation,state,before_json,after_json,change_reason,created_by,created_at,reviewed_by,reviewed_at,activated_at FROM knowledge_item_revisions WHERE slug=? ORDER BY revision_number DESC LIMIT 100").bind(slug).all();
  return rows.results || [];
}

export async function approveKnowledgeRevision(db, slug, revisionId, input = {}) {
  if (input.confirmation !== "APPROVE") throw new Error("Explicit owner confirmation is required. Send confirmation='APPROVE' only after Adrian approves this exact revision.");
  const revision = await getKnowledgeRevision(db,slug,revisionId);
  if (!revision) throw new Error("Revision not found.");
  if (revision.state !== "pending_approval") throw new Error("Only pending revisions can be approved.");
  const current = await getKnowledgeItem(db,slug);
  const after = revision.after_json ? JSON.parse(revision.after_json) : null;
  await applySnapshot(db,slug,after,current);
  await db.prepare("UPDATE knowledge_item_revisions SET state='superseded' WHERE slug=? AND state='active'").bind(slug).run();
  const reviewedAt = now();
  await db.prepare("UPDATE knowledge_item_revisions SET state='active',item_id=(SELECT id FROM knowledge_items WHERE slug=?),reviewed_by=?,reviewed_at=?,activated_at=? WHERE revision_id=?")
    .bind(slug,String(input.approved_by || "Adrian").slice(0,120),reviewedAt,reviewedAt,revisionId).run();
  return getKnowledgeRevision(db,slug,revisionId);
}

export async function rejectKnowledgeRevision(db, slug, revisionId, input = {}) {
  const revision = await getKnowledgeRevision(db,slug,revisionId);
  if (!revision) throw new Error("Revision not found.");
  if (revision.state !== "pending_approval") throw new Error("Only pending revisions can be rejected.");
  await db.prepare("UPDATE knowledge_item_revisions SET state='rejected',reviewed_by=?,reviewed_at=? WHERE revision_id=?")
    .bind(String(input.rejected_by || "Adrian").slice(0,120),now(),revisionId).run();
  return getKnowledgeRevision(db,slug,revisionId);
}

export async function restoreKnowledgeRevision(db, slug, revisionId, input = {}) {
  const target = await getKnowledgeRevision(db,slug,revisionId);
  if (!target) throw new Error("Revision not found.");
  if (!target.after_json) throw new Error("A deletion revision cannot be restored as content.");
  const current = await getKnowledgeItem(db,slug);
  if (!current) throw new Error("Current item is missing; create a new revision using the desired content.");
  return createKnowledgeRevision(db,{...JSON.parse(target.after_json),slug,operation:"restore",change_reason:input.change_reason || ("Restore revision "+target.revision_number)},current,{actor:input.actor || "luci"});
}
