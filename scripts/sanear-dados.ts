import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const SNAPSHOT_PATH = path.join(ROOT, "src/data/offline/snapshot.json");
const NEWS_PATH = path.join(ROOT, "src/data/offline/news.json");
const MCP_PATH = "/workspace/auditoria-atlas-ia/mcp_snapshot.json";
const OUT_DIR = path.join(ROOT, "public/data");
const DATA_DIR = path.join(ROOT, "data");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

const snap = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, "utf8"));
const newsRaw = JSON.parse(fs.readFileSync(NEWS_PATH, "utf8"));
const mcp = fs.existsSync(MCP_PATH) ? JSON.parse(fs.readFileSync(MCP_PATH, "utf8")) : null;

// Deterministic rules to quarantine synthetic/hallucinated AI version entries
// e.g. "Meta EIMU v11", "Bolt.new v9", "Parea AI V9", "Notebook Pro X13", "Granola v10", "Leya v9", "SciSpace v10"
const SYNTHETIC_NAME_RE =
  /\b(v\d{2,}|v[4-9](?:\.\d+)?|x\d{2,}|video-0[4-9]|pro\s+v\d+|\d{2}\.\d)\b/i;
const REAL_VERSION_ALLOWLIST = new Set([
  "v0.dev",
  "v0",
  "midjourney v6",
  "midjourney v7",
  "flux 1.1 pro",
  "gpt-4",
  "gpt-4o",
  "gpt-5",
  "claude 3.5 sonnet",
  "claude 3.7 sonnet",
  "claude 4",
  "llama 3",
  "llama 4",
  "gemini 2.0",
  "gemini 2.5",
  "deepseek v3",
  "deepseek-r1",
  "suno v3.5",
  "suno v4",
  "recraft v3",
]);

function normalizeName(s: string): string {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function baseProductName(s: string): string {
  return normalizeName(s)
    .replace(/\b(v|ver|version|x|pro|plus|ultra|max|mini|turbo|alpha|beta)?\s*\d+(?:\.\d+)?\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const rawAis: any[] = Array.isArray(snap.discovered_ais) ? snap.discovered_ais : [];
const keptAis: any[] = [];
const quarantinedAis: Array<{ name: string; company?: string; reason: string }> = [];
const seenNames = new Set<string>();
const seenBasePerDomain = new Map<string, number>();

for (const ai of rawAis) {
  const name = String(ai.name || "").trim();
  const norm = normalizeName(name);
  if (!norm) {
    quarantinedAis.push({ name, company: ai.company, reason: "empty_name" });
    continue;
  }
  if (seenNames.has(norm)) {
    quarantinedAis.push({ name, company: ai.company, reason: "duplicate_name" });
    continue;
  }
  const isAllowed = REAL_VERSION_ALLOWLIST.has(norm);
  if (!isAllowed && SYNTHETIC_NAME_RE.test(name)) {
    quarantinedAis.push({ name, company: ai.company, reason: "synthetic_version_pattern" });
    continue;
  }
  // Check repeated synthetic clones of the same base product name (e.g. "Parea AI v2", "Parea AI v3")
  const base = baseProductName(name);
  let host = "";
  try {
    host = new URL(ai.official_url || ai.url || "").hostname.replace(/^www\./, "");
  } catch {
    host = "";
  }
  const key = `${base}::${host}`;
  const count = seenBasePerDomain.get(key) || 0;
  if (!isAllowed && base.length >= 4 && count >= 1 && /\b(v\d|x\d|\d{2})\b/i.test(name)) {
    quarantinedAis.push({ name, company: ai.company, reason: "incremental_version_clone" });
    continue;
  }
  seenNames.add(norm);
  seenBasePerDomain.set(key, count + 1);
  keptAis.push(ai);
}

// Merge discovered_events + 6 real new events from MCP snapshot (18-20/12)
const rawEvents: any[] = Array.isArray(snap.discovered_events) ? snap.discovered_events : [];
const eventTitleSet = new Set(rawEvents.map((e) => normalizeName(e.title || "")));
const mergedEvents = [...rawEvents];
let addedEventsCount = 0;

if (mcp?.discoveries?.events && Array.isArray(mcp.discoveries.events)) {
  for (const ev of mcp.discoveries.events) {
    const title = String(ev.title || "").trim();
    const norm = normalizeName(title);
    if (!norm || eventTitleSet.has(norm)) continue;
    eventTitleSet.add(norm);
    mergedEvents.unshift({
      id: ev.id || `ev-2026-12-${addedEventsCount + 1}`,
      year: ev.year || 2025,
      month: ev.month || null,
      title,
      description: ev.description || title,
      category: ev.category || "Lançamento",
      source: ev.source || "Atlas da IA (MCP 20/12/2026)",
      created_at: ev.created_at || "2026-12-20T00:00:00.000Z",
    });
    addedEventsCount++;
  }
}

const benchmarks = Array.isArray(snap.discovered_benchmarks) ? snap.discovered_benchmarks : [];
const fundamentals = Array.isArray(snap.discovered_fundamentals) ? snap.discovered_fundamentals : [];
const newsItems = Array.isArray(newsRaw.items) ? newsRaw.items : [];

const files: Record<string, unknown> = {
  "discovered-ais.json": keptAis,
  "discovered-events.json": mergedEvents,
  "discovered-benchmarks.json": benchmarks,
  "discovered-fundamentals.json": fundamentals,
  "news.json": {
    updatedAt: "2026-12-20",
    items: newsItems,
  },
};

const manifestFiles: Record<string, { sha256: string; bytes: number; count: number }> = {};
for (const [filename, payload] of Object.entries(files)) {
  const json = JSON.stringify(payload);
  const fullPath = path.join(OUT_DIR, filename);
  fs.writeFileSync(fullPath, json, "utf8");
  const sha256 = crypto.createHash("sha256").update(json).digest("hex");
  const count = Array.isArray(payload) ? payload.length : Array.isArray((payload as any).items) ? (payload as any).items.length : 0;
  manifestFiles[filename] = { sha256, bytes: Buffer.byteLength(json, "utf8"), count };
}

const manifest = {
  version: 1,
  updatedAt: "2026-12-20",
  generatedAt: new Date().toISOString(),
  source: "https://phalmeida-dot.github.io/atlas-da-ia/data/manifest.json",
  counts: {
    discoveredAis: keptAis.length,
    quarantinedAis: quarantinedAis.length,
    discoveredEvents: mergedEvents.length,
    addedEventsFromDelta: addedEventsCount,
    discoveredBenchmarks: benchmarks.length,
    discoveredFundamentals: fundamentals.length,
    newsItems: newsItems.length,
  },
  files: manifestFiles,
};

fs.writeFileSync(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
fs.writeFileSync(
  path.join(DATA_DIR, "quarantine-summary.json"),
  JSON.stringify(
    {
      auditedAt: "2026-12-20",
      originalCount: rawAis.length,
      keptCount: keptAis.length,
      quarantinedCount: quarantinedAis.length,
      sampleQuarantined: quarantinedAis.slice(0, 30),
    },
    null,
    2
  ) + "\n",
  "utf8"
);

console.log(JSON.stringify(manifest.counts, null, 2));
