import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { videosForAi, youtubeSearchUrl, type VideosByAiPayload } from "../src/lib/videos";

const payload = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "public/data/videos-por-ia.json"), "utf8"),
) as VideosByAiPayload;

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

describe("vídeos específicos por IA", () => {
  const ids = ["chatgpt", "claude", "cursor", "midjourney", "perplexity"];

  test("as 128 IAs curadas têm pelo menos 2 vídeos específicos", () => {
    const curated = Object.values(payload.byAi).filter((e) => e.kind === "curated");
    expect(curated.length).toBe(128);
    expect(curated.filter((e) => e.videos.length >= 2).length).toBe(128);
  });

  test("fichas distintas exibem vídeos diferentes e específicos da própria IA", () => {
    const sets = ids.map((id) => videosForAi(payload, id));
    for (const [i, id] of ids.entries()) {
      expect(sets[i].length).toBeGreaterThanOrEqual(2);
      const name = fold(payload.byAi[id].name);
      for (const v of sets[i]) {
        expect(fold(v.title)).toContain(name);
        expect(v.videoId).toMatch(/^[\w-]{11}$/);
        expect(v.durationSec).toBeLessThanOrEqual(150 * 60);
      }
    }
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = new Set(sets[i].map((v) => v.videoId));
        const overlap = sets[j].filter((v) => a.has(v.videoId));
        expect(overlap.length).toBe(0);
      }
    }
  });

  test("nenhum vídeo é compartilhado entre IAs curadas diferentes de forma genérica", () => {
    const owner = new Map<string, string[]>();
    for (const [id, e] of Object.entries(payload.byAi)) {
      if (e.kind !== "curated") continue;
      for (const v of e.videos) owner.set(v.videoId, [...(owner.get(v.videoId) ?? []), id]);
    }
    const shared = [...owner.values()].filter((x) => x.length > 1);
    // Um mesmo vídeo pode citar duas ferramentas (ex.: comparativos), mas deve ser exceção rara.
    expect(shared.length).toBeLessThanOrEqual(10);
  });

  test("descobertas com nome genérico não trazem vídeos de jogo ou música", () => {
    for (const id of ["ada", "arize-phoenix", "jan", "heydoc-ai-health", "wandb", "hour-one"]) {
      const vids = payload.byAi[id]?.videos ?? [];
      for (const v of vids) {
        expect(fold(v.title)).not.toMatch(/resident evil|valorant|monsters|roulette|dance|hey doc!/);
      }
    }
  });

  test("IA sem vídeo específico cai no link de busca do YouTube", () => {
    expect(videosForAi(payload, "id-inexistente")).toEqual([]);
    expect(youtubeSearchUrl("Ada")).toBe("https://www.youtube.com/results?search_query=Ada%20tutorial");
  });

  test("a ficha usa o componente específico e nunca o fallback genérico", () => {
    const ficha = fs.readFileSync(path.join(process.cwd(), "src/routes/ia.$slug.tsx"), "utf8");
    const catalogo = fs.readFileSync(path.join(process.cwd(), "src/routes/catalogo.tsx"), "utf8");
    const comp = fs.readFileSync(path.join(process.cwd(), "src/components/YoutubeVideos.tsx"), "utf8");
    expect(ficha).toContain("<YoutubeVideos aiId={item.id} aiName={item.name} />");
    expect(catalogo).toContain("<YoutubeVideos aiId={active.id} aiName={active.name} />");
    expect(comp).toContain("videos-especificos-vazio");
  });
});
