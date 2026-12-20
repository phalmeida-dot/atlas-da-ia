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
