import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const SOURCES = JSON.parse(fs.readFileSync(path.join(ROOT, "data/sources.json"), "utf8"));
const OUT_DIR = path.join(ROOT, "public/data");

function extractTag(block: string, tag: string): string {
  const m = block.match(new RegExp(`<${tag}[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?<\\/${tag}>`, "i"));
  return m ? m[1].replace(/<[^>]+>/g, "").trim() : "";
}

async function fetchFeed(feed: { name: string; url: string; lang: string }) {
  try {
    const res = await fetch(feed.url, { signal: AbortSignal.timeout(12000), headers: { "user-agent": "AtlasDaIA-RSS-Bot/1.0" } });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = [...xml.matchAll(/<(?:item|entry)[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi)].slice(0, 15);
    return items
      .map((m) => {
        const block = m[1];
        const title = extractTag(block, "title");
        const linkMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
        const link = linkMatch ? linkMatch[1] : extractTag(block, "link");
        const pubDate = extractTag(block, "pubDate") || extractTag(block, "updated") || extractTag(block, "published");
        const summary = extractTag(block, "description") || extractTag(block, "summary");
        return { title, link, source: feed.name, lang: feed.lang, pubDate, summary: summary.slice(0, 260) };
      })
      .filter((x) => x.title && x.link);
  } catch {
    return [];
  }
}

const existing = JSON.parse(fs.readFileSync(path.join(OUT_DIR, "news.json"), "utf8"));
const fetched = (await Promise.all(SOURCES.feeds.map(fetchFeed))).flat();
const seen = new Set<string>();
const merged = [...fetched, ...(existing.items || [])].filter((item) => {
  const key = String(item.link || "").split("?")[0].toLowerCase();
  if (!key || seen.has(key)) return false;
  seen.add(key);
  return true;
}).slice(0, 100);

const today = new Date().toISOString().slice(0, 10);
const payload = { updatedAt: today, items: merged };
const json = JSON.stringify(payload);
fs.writeFileSync(path.join(OUT_DIR, "news.json"), json, "utf8");

const manifestPath = path.join(OUT_DIR, "manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
manifest.updatedAt = today;
manifest.generatedAt = new Date().toISOString();
manifest.counts.newsItems = merged.length;
manifest.files["news.json"] = {
  sha256: crypto.createHash("sha256").update(json).digest("hex"),
  bytes: Buffer.byteLength(json, "utf8"),
  count: merged.length,
};
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(`Notícias atualizadas: ${merged.length} itens (${fetched.length} novos de RSS oficial).`);
