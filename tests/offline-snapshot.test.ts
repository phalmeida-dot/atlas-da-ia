import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { DataManifestSchema, SYNTHETIC_AI_PATTERN } from "../src/data/schema";

const manifest = DataManifestSchema.parse(JSON.parse(readFileSync("public/data/manifest.json", "utf8")));
const ais = JSON.parse(readFileSync("public/data/discovered-ais.json", "utf8")) as Array<{ id: string; name: string }>;
const events = JSON.parse(readFileSync("public/data/discovered-events.json", "utf8")) as Array<{ id: string; title: string }>;
const news = JSON.parse(readFileSync("public/data/news.json", "utf8")) as { updatedAt: string; items: unknown[] };

describe("Base pública versionada (public/data)", () => {
  test("manifesto válido com contagens consistentes", () => {
    expect(manifest.counts.discoveredAis).toBe(ais.length);
    expect(manifest.counts.discoveredEvents).toBe(events.length);
    expect(manifest.counts.newsItems).toBe(news.items.length);
  });

  test("zero fichas sintéticas/alucinadas no catálogo descoberto", () => {
    const leaks = ais.filter((a) => SYNTHETIC_AI_PATTERN.test(a.name));
    expect(leaks.length).toBe(0);
  });

  test("delta de 6 eventos reais (18-20/12/2026) incorporado", () => {
    expect(events.length).toBeGreaterThanOrEqual(278);
    expect(manifest.counts.addedEventsFromDelta).toBeGreaterThanOrEqual(6);
  });
});
