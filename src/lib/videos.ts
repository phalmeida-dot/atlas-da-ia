import { useQuery } from "@tanstack/react-query";
import { fetchDataset } from "@/lib/data-repo";

export interface AtlasVideo {
  videoId: string;
  title: string;
  channel: string;
  published: string;
  link: string;
  curated?: boolean;
}

export interface VideosPayload {
  updatedAt: string;
  items: AtlasVideo[];
}

export function useVideos() {
  return useQuery<VideosPayload>({
    queryKey: ["atlas_videos"],
    queryFn: () => fetchDataset<VideosPayload>("videos.json", { updatedAt: "2026-12-20", items: [] }),
    staleTime: 10 * 60 * 1000,
  });
}

export function embedUrl(videoId: string, autoplay = false): string {
  return "https://www.youtube-nocookie.com/embed/" + videoId + "?rel=0" + (autoplay ? "&autoplay=1" : "");
}

export function thumbnailUrl(videoId: string): string {
  return "https://i.ytimg.com/vi/" + videoId + "/mqdefault.jpg";
}

function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

const STOP = new Set(["the", "and", "for", "com", "para", "uma", "dos", "das", "que", "video", "videos", "tutorial", "inteligencia", "artificial"]);

/** Vídeos do acervo relacionados à consulta (nome da IA, empresa, caso de uso). */
export function matchVideos(videos: AtlasVideo[], query: string, limit = 6): AtlasVideo[] {
  const words = fold(query)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !STOP.has(w));
  if (words.length === 0) return [];
  return videos
    .map((v) => {
      const hay = fold(v.title + " " + v.channel);
      const score = words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
      return { v, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.v);
}

export function formatVideoDate(iso: string): string {
  const m = (iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? m[3] + "/" + m[2] + "/" + m[1] : "";
}

/* ------------------------------------------------------------------ */
/* Vídeos específicos por IA (public/data/videos-por-ia.json)          */
/* ------------------------------------------------------------------ */

export interface AiSpecificVideo {
  videoId: string;
  title: string;
  channel: string;
  durationSec: number;
  duration: string;
  views: number;
  publishedText: string;
  publishedApprox: string | null;
  verified?: boolean;
  lang?: string;
  link: string;
  score?: number;
}

export interface AiVideoEntry {
  name: string;
  kind: "curated" | "discovered" | string;
  videos: AiSpecificVideo[];
}

export interface VideosByAiPayload {
  updatedAt: string;
  byAi: Record<string, AiVideoEntry>;
}

let memoryCache: VideosByAiPayload | null = null;

/** Carrega o índice por IA sob demanda; mantém em memória após a primeira leitura. */
export async function loadVideosByAi(): Promise<VideosByAiPayload> {
  if (memoryCache && Object.keys(memoryCache.byAi).length > 0) return memoryCache;
  const data = await fetchDataset<VideosByAiPayload>("videos-por-ia.json", { updatedAt: "", byAi: {} });
  if (data && data.byAi && Object.keys(data.byAi).length > 0) memoryCache = data;
  return data ?? { updatedAt: "", byAi: {} };
}

export function useVideosByAi() {
  return useQuery<VideosByAiPayload>({
    queryKey: ["atlas_videos_por_ia"],
    queryFn: loadVideosByAi,
    staleTime: 30 * 60 * 1000,
  });
}

export function normalizeAiName(value: string): string {
  return fold(value || "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Vídeos específicos de uma IA pelo id (slug) ou, se não achar, pelo nome exato. */
export function videosForAi(payload: VideosByAiPayload | undefined, aiId?: string, aiName?: string): AiSpecificVideo[] {
  if (!payload?.byAi) return [];
  if (aiId && payload.byAi[aiId]) return payload.byAi[aiId].videos ?? [];
  if (aiName) {
    const target = normalizeAiName(aiName);
    if (!target) return [];
    const entries = Object.values(payload.byAi);
    const hit =
      entries.find((e) => e.kind === "curated" && normalizeAiName(e.name) === target) ??
      entries.find((e) => normalizeAiName(e.name) === target);
    return hit?.videos ?? [];
  }
  return [];
}

/** Converte um vídeo específico para o formato usado pelo player integrado. */
export function toAtlasVideo(v: AiSpecificVideo): AtlasVideo {
  return {
    videoId: v.videoId,
    title: v.title,
    channel: v.channel,
    published: v.publishedApprox ?? "",
    link: v.link || "https://www.youtube.com/watch?v=" + v.videoId,
  };
}

export function formatViews(views: number): string {
  if (!views || views <= 0) return "";
  if (views >= 1_000_000) return (views / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " mi de visualizações";
  if (views >= 1_000) return (views / 1_000).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " mil visualizações";
  return views.toLocaleString("pt-BR") + (views === 1 ? " visualização" : " visualizações");
}

export function videoYear(v: AiSpecificVideo): string {
  const m = (v.publishedApprox || "").match(/^(\d{4})/);
  return m ? m[1] : "";
}

export function youtubeSearchUrl(term: string): string {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent((term || "").trim() + " tutorial");
}
