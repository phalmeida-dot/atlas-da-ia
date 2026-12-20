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

console.log(`OK: manifest v${manifest.version} (${manifest.updatedAt}) | ${ais.length} AIs saneadas (0 sintéticas) | ${events.length} eventos | ${news.items.length} notícias.`);
