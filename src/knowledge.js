import skillCoding from "../knowledge/skill/skill-coding/SKILL.md";
import skillOffice from "../knowledge/skill/skill-office/SKILL.md";
import skillResearch from "../knowledge/skill/skill-research/SKILL.md";
import skillSocial from "../knowledge/skill/skill-social-media/SKILL.md";
import skillBusiness from "../knowledge/skill/skill-business/SKILL.md";
import skillSecretary from "../knowledge/skill/skill-secretary/SKILL.md";
import makeTheFilm from "../knowledge/skill/skill-video/make-the-film/SKILL.md";
import makeTheFilmTooling from "../knowledge/skill/skill-video/make-the-film/TOOLING.md";
import vercelReactBestPractices from "../knowledge/skill/skill-coding/vercel-react-best-practices/SKILL.md";
import unityGameDevelopment from "../knowledge/skill/skill-unity/unity-game-development/SKILL.md";
import unityTeamProject from "../knowledge/skill/skill-unity/unity-team-project/SKILL.md";
import unityReview from "../knowledge/skill/skill-unity/unity-review/SKILL.md";
import faqDocs from "../knowledge/faq/FAQ.md";
import wikiDocs from "../knowledge/wiki/ARCHITECTURE.md";
import knowledgeSystemDocs from "../knowledge/wiki/KNOWLEDGE-SYSTEM.md";
import permanentInstructionsDocs from "../knowledge/wiki/PERMANENT-INSTRUCTIONS.md";
import identityRevisionDocs from "../knowledge/wiki/IDENTITY-AND-INSTRUCTION-REVISIONS.md";
import indexDocs from "../knowledge/index/CATALOG.md";
import structureDocs from "../knowledge/structure/STRUCTURE.md";
import recentInstructions from "../knowledge/recent-instructions/2026-12-15-knowledge-architecture.md";

export const REPOSITORY_KNOWLEDGE = [
  { kind: "skill", slug: "skill-coding", title: "Coding and Software Workshop", description: "Plan, inspect, patch, test and document software changes safely.", content: skillCoding, source_uri: "knowledge/skill/skill-coding/SKILL.md" },
  { kind: "skill", slug: "vercel-react-best-practices", title: "Vercel React Best Practices", description: "Vercel Engineering guidance for React and Next.js performance, rendering, data fetching and bundle optimization.", content: vercelReactBestPractices, source_uri: "knowledge/skill/skill-coding/vercel-react-best-practices/SKILL.md" },
  { kind: "skill", slug: "skill-office", title: "Office and Productivity", description: "Documents, spreadsheets, email, schedules and structured office tasks.", content: skillOffice, source_uri: "knowledge/skill/skill-office/SKILL.md" },
  { kind: "skill", slug: "skill-research", title: "Research and Verification", description: "Multi-source research, evidence grading and uncertainty handling.", content: skillResearch, source_uri: "knowledge/skill/skill-research/SKILL.md" },
  { kind: "skill", slug: "skill-social-media", title: "Social Media Operations", description: "Content planning, platform-specific writing and post review.", content: skillSocial, source_uri: "knowledge/skill/skill-social-media/SKILL.md" },
  { kind: "skill", slug: "skill-business", title: "Business Operations", description: "Business planning, customer workflows, operations and reporting.", content: skillBusiness, source_uri: "knowledge/skill/skill-business/SKILL.md" },
  { kind: "skill", slug: "skill-secretary", title: "Executive Secretary", description: "Task intake, prioritization, delegation and follow-through.", content: skillSecretary, source_uri: "knowledge/skill/skill-secretary/SKILL.md" },
  { kind: "skill", slug: "make-the-film", title: "Make the Film", description: "Create short films and motion pieces with original rendering, synchronized picture and sound, iterative workprints, visual review and verified delivery.", content: makeTheFilm, source_uri: "knowledge/skill/skill-video/make-the-film/SKILL.md" },
  { kind: "wiki", slug: "make-the-film-tooling", title: "Make the Film Tooling Reference", description: "Supplementary rendering, GPU, FFmpeg and audio verification reference for the Make the Film skill.", content: makeTheFilmTooling, source_uri: "knowledge/skill/skill-video/make-the-film/TOOLING.md" },
  { kind: "skill", slug: "skill-unity-game-development", title: "Unity Game Development", description: "Build Unity 6 projects as real, importable files (C# scripts, Editor setup scripts, packages, build steps) without claiming to run the Editor.", content: unityGameDevelopment, source_uri: "knowledge/skill/skill-unity/unity-game-development/SKILL.md", version: "1.0.0", metadata: { domain: "game-development", owner_agent: ["developer", "architect"], tags: ["unity", "game-development", "csharp"] } },
  { kind: "skill", slug: "skill-unity-team-project", title: "Unity Team Project (multi-agent)", description: "How OFFIC8 agents split one hard Unity project, hand work over with a file contract, review it and package it.", content: unityTeamProject, source_uri: "knowledge/skill/skill-unity/unity-team-project/SKILL.md", version: "1.0.0", metadata: { domain: "game-development", owner_agent: ["secretary", "architect", "developer", "inspector", "social"], tags: ["unity", "game-development", "multi-agent"] } },
  { kind: "skill", slug: "skill-unity-review", title: "Unity Review (Inspector)", description: "Checklist for reviewing Unity C# code and project plans before the owner opens them in Unity.", content: unityReview, source_uri: "knowledge/skill/skill-unity/unity-review/SKILL.md", version: "1.0.0", metadata: { domain: "quality", owner_agent: ["inspector", "developer"], tags: ["unity", "review", "qa"] } },
  { kind: "faq", slug: "core-faq", title: "LUCI Core FAQ", description: "How LUCI Core stores skills, calls multiple models and protects credentials.", content: faqDocs, source_uri: "knowledge/faq/FAQ.md" },
  { kind: "wiki", slug: "core-architecture", title: "LUCI Core Architecture", description: "Responsibilities and boundaries of LUCI Core.", content: wikiDocs, source_uri: "knowledge/wiki/ARCHITECTURE.md" },
  { kind: "wiki", slug: "knowledge-system", title: "LUCI Knowledge System and Operating Rules", description: "LUCI knowledge domains, luci-id, synchronization, retrieval and honest-use rules.", content: knowledgeSystemDocs, source_uri: "knowledge/wiki/KNOWLEDGE-SYSTEM.md" },
  { kind: "wiki", slug: "permanent-instructions", title: "LUCI Permanent Instructions Policy", description: "How LUCI must save, catalog, sync and apply Adrian’s durable instructions, with protected revision and approval rules.", content: permanentInstructionsDocs, source_uri: "knowledge/wiki/PERMANENT-INSTRUCTIONS.md" },
  { kind: "wiki", slug: "identity-instruction-revisions", title: "Identity and Permanent Instruction Revisions", description: "Protected revision history, approval, restoration, deletion and management API for LUCI identity and permanent instructions.", content: identityRevisionDocs, source_uri: "knowledge/wiki/IDENTITY-AND-INSTRUCTION-REVISIONS.md" },
  { kind: "index", slug: "core-catalog", title: "Knowledge Catalog", description: "Catalog of top-level knowledge areas and skill categories.", content: indexDocs, source_uri: "knowledge/index/CATALOG.md" },
  { kind: "index", slug: "core-structure", title: "Knowledge Structure", description: "Rules for categorizing and maintaining knowledge records.", content: structureDocs, source_uri: "knowledge/structure/STRUCTURE.md" },
  { kind: "index", slug: "recent-instructions-2026-12-15", title: "Recent Instruction: Knowledge Architecture", description: "Initial direction for separate knowledge folders and multi-AI skill execution.", content: recentInstructions, source_uri: "knowledge/recent-instructions/2026-12-15-knowledge-architecture.md" }
];

const now = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const splitChunks = text => {
  const chunks = [];
  for (let offset = 0; offset < String(text || "").length; offset += 1800) chunks.push(String(text).slice(offset, offset + 1800));
  return chunks.length ? chunks : [""];
};
async function checksum(text) {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map(value => value.toString(16).padStart(2, "0")).join("");
}

export async function syncRepositoryKnowledge(db) {
  if (!db) throw new Error("KNOWLEDGE_DB binding is missing.");
  const timestamp = now();
  let synced = 0, unchanged = 0, skippedManual = 0;
  for (const item of REPOSITORY_KNOWLEDGE) {
    const digest = await checksum(item.content);
    const source = await db.prepare("SELECT checksum FROM knowledge_sources WHERE source_uri=?").bind(item.source_uri).first();
    if (source?.checksum === digest) { unchanged++; continue; }
    const existing = await db.prepare("SELECT id,source_type FROM knowledge_items WHERE slug=?").bind(item.slug).first();
    if (existing && existing.source_type !== "repository") { skippedManual++; continue; }
    const itemId = existing?.id || uid();
    await db.prepare(
      "INSERT INTO knowledge_items(id,kind,slug,title,description,content,source_type,source_uri,version,status,metadata_json,created_at,updated_at) " +
      "VALUES(?,?,?,?,?,?,'repository',?,?,'active',?,?,?) " +
      "ON CONFLICT(slug) DO UPDATE SET kind=excluded.kind,title=excluded.title,description=excluded.description,content=excluded.content,source_type='repository',source_uri=excluded.source_uri,version=excluded.version,status='active',metadata_json=json_patch(COALESCE(knowledge_items.metadata_json,'{}'),excluded.metadata_json),updated_at=excluded.updated_at " +
      "WHERE knowledge_items.source_type='repository'"
    ).bind(itemId,item.kind,item.slug,item.title,item.description,item.content,item.source_uri,String(item.version || "1"),JSON.stringify(item.metadata || {}),timestamp,timestamp).run();
    await db.prepare("DELETE FROM knowledge_chunks WHERE item_id=?").bind(itemId).run();
    const chunks = splitChunks(item.content);
    for (let i = 0; i < chunks.length; i++) {
      await db.prepare("INSERT INTO knowledge_chunks(id,item_id,chunk_index,content,created_at) VALUES(?,?,?,?,?)")
        .bind(uid(),itemId,i,chunks[i],timestamp).run();
    }
    await db.prepare(
      "INSERT INTO knowledge_sources(id,source_type,source_uri,title,checksum,last_seen_at,metadata_json) VALUES(?,?,?,?,?,?, '{}') " +
      "ON CONFLICT(source_uri) DO UPDATE SET title=excluded.title,checksum=excluded.checksum,last_seen_at=excluded.last_seen_at"
    ).bind(uid(),"repository",item.source_uri,item.title,digest,timestamp).run();
    synced++;
  }
  return { synced, unchanged, skipped_manual: skippedManual, total: REPOSITORY_KNOWLEDGE.length, synced_at: timestamp };
}

export async function searchKnowledge(db, query, kind = null) {
  const q = String(query || "").trim().slice(0, 250);
  if (!q) return [];
  const pattern = "%" + q.replace(/[\\%_]/g, value => "\\" + value) + "%";
  const rows = await db.prepare(
    "SELECT id,kind,slug,title,description,source_uri,version,updated_at,substr(content,1,2400) AS excerpt " +
    "FROM knowledge_items WHERE status='active' AND (? IS NULL OR kind=?) " +
    "AND (title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR content LIKE ? ESCAPE '\\') " +
    "ORDER BY updated_at DESC LIMIT 20"
  ).bind(kind,kind,pattern,pattern,pattern).all();
  return rows.results || [];
}

export async function listKnowledge(db, kind = null, query = "") {
  const q = String(query || "").trim().slice(0, 200);
  const pattern = "%" + q + "%";
  const rows = await db.prepare(
    "SELECT id,kind,slug,title,description,source_type,source_uri,version,status,updated_at " +
    "FROM knowledge_items WHERE (? IS NULL OR kind=?) AND (?='' OR title LIKE ? OR slug LIKE ?) " +
    "ORDER BY kind,title LIMIT 200"
  ).bind(kind,kind,q,pattern,pattern).all();
  return rows.results || [];
}

export async function getKnowledgeItem(db, slug) {
  return db.prepare("SELECT * FROM knowledge_items WHERE slug=? LIMIT 1").bind(slug).first();
}

export async function saveKnowledgeItem(db, input, existing = null) {
  const kind = String(input.kind || existing?.kind || "");
  if (!["skill","wiki","faq","index"].includes(kind)) throw new Error("kind must be skill, wiki, faq, or index.");
  const slug = String(input.slug || existing?.slug || "").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").slice(0, 100);
  const title = String(input.title || existing?.title || "").slice(0, 180);
  const description = String(input.description ?? existing?.description ?? "").slice(0, 800);
  const content = String(input.content ?? existing?.content ?? "").slice(0, 200000);
  if (!slug || !title || !content) throw new Error("slug, title and content are required.");
  const timestamp = now(), id = existing?.id || uid(), version = String(input.version || existing?.version || "1").slice(0, 32);
  const status = ["active","draft","archived"].includes(input.status) ? input.status : (existing?.status || "active");
  const metadata = JSON.stringify(input.metadata || (existing?.metadata_json ? JSON.parse(existing.metadata_json) : {}));
  await db.prepare(
    "INSERT INTO knowledge_items(id,kind,slug,title,description,content,source_type,source_uri,version,status,metadata_json,created_at,updated_at) " +
    "VALUES(?,?,?,?,?,?,'manual',NULL,?,?,?,?,?) " +
    "ON CONFLICT(slug) DO UPDATE SET kind=excluded.kind,title=excluded.title,description=excluded.description,content=excluded.content,source_type='manual',source_uri=NULL,version=excluded.version,status=excluded.status,metadata_json=excluded.metadata_json,updated_at=excluded.updated_at"
  ).bind(id,kind,slug,title,description,content,version,status,metadata,timestamp,timestamp).run();
  await db.prepare("DELETE FROM knowledge_chunks WHERE item_id=?").bind(id).run();
  const chunks = splitChunks(content);
  for (let i = 0; i < chunks.length; i++) {
    await db.prepare("INSERT INTO knowledge_chunks(id,item_id,chunk_index,content,created_at) VALUES(?,?,?,?,?)")
      .bind(uid(),id,i,chunks[i],timestamp).run();
  }
  return getKnowledgeItem(db, slug);
}
