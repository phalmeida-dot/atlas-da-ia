import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";
import {
  DataManifestSchema,
  DiscoveredAiSchema,
  DiscoveredEventSchema,
  NewsPayloadSchema,
  SYNTHETIC_AI_PATTERN,
  VideosByAiSchema,
} from "../src/data/schema";

const OUT_DIR = path.join(process.cwd(), "public/data");

const manifestRaw = JSON.parse(fs.readFileSync(path.join(OUT_DIR, "manifest.json"), "utf8"));
const manifest = DataManifestSchema.parse(manifestRaw);

for (const [filename, meta] of Object.entries(manifest.files)) {
  const fullPath = path.join(OUT_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const actualHash = crypto.createHash("sha256").update(raw).digest("hex");
  if (actualHash !== meta.sha256) {
    throw new Error(`SHA-256 mismatch for ${filename}: expected ${meta.sha256}, got ${actualHash}`);
  }
}

const ais = z.array(DiscoveredAiSchema).parse(JSON.parse(fs.readFileSync(path.join(OUT_DIR, "discovered-ais.json"), "utf8")));
const syntheticLeaks = ais.filter((a) => SYNTHETIC_AI_PATTERN.test(a.name));
if (syntheticLeaks.length > 0) {
  throw new Error(`Synthetic AI entries leaked into discovered-ais.json: ${syntheticLeaks.slice(0, 5).map((a) => a.name).join(", ")}`);
}

const events = z.array(DiscoveredEventSchema).parse(JSON.parse(fs.readFileSync(path.join(OUT_DIR, "discovered-events.json"), "utf8")));
const news = NewsPayloadSchema.parse(JSON.parse(fs.readFileSync(path.join(OUT_DIR, "news.json"), "utf8")));

let videosPorIaInfo = "";
const videosPorIaPath = path.join(OUT_DIR, "videos-por-ia.json");
if (fs.existsSync(videosPorIaPath)) {
  const vpi = VideosByAiSchema.parse(JSON.parse(fs.readFileSync(videosPorIaPath, "utf8")));
  if (!manifest.files["videos-por-ia.json"]) throw new Error("manifest.json não lista videos-por-ia.json");
  const curated = Object.entries(vpi.byAi).filter(([, e]) => e.kind === "curated");
  const curatedMissing = curated.filter(([, e]) => e.videos.length === 0).map(([id]) => id);
  if (curatedMissing.length > 0) throw new Error("IAs curadas sem vídeo específico: " + curatedMissing.join(", "));
  for (const [id, e] of Object.entries(vpi.byAi)) {
    const ids = new Set<string>();
    for (const video of e.videos) {
      if (ids.has(video.videoId)) throw new Error("Vídeo duplicado em " + id + ": " + video.videoId);
      ids.add(video.videoId);
    }
  }
  const discoveredWith = Object.values(vpi.byAi).filter((e) => e.kind === "discovered" && e.videos.length > 0).length;
  videosPorIaInfo = " | vídeos por IA: " + curated.length + " curadas, " + discoveredWith + " descobertas com vídeos";
}

console.log(`OK: manifest v${manifest.version} (${manifest.updatedAt}) | ${ais.length} AIs saneadas (0 sintéticas) | ${events.length} eventos | ${news.items.length} notícias.${videosPorIaInfo}`);
