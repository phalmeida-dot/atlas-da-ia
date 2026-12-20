import { ExternalLink, Youtube } from "lucide-react";
import { useNewsFeedData } from "@/lib/discovered";

interface YoutubeVideosProps {
  query?: string;
  title?: string;
  limit?: number;
}

export function YoutubeVideos({ query = "", title = "Vídeos e materiais recomendados", limit = 4 }: YoutubeVideosProps) {
  const { data } = useNewsFeedData();
  const q = query.trim().toLowerCase();
  const videos = (data?.items ?? [])
    .filter((i) => String(i.link || "").includes("youtube.com") || String(i.link || "").includes("youtu.be"))
    .filter((i) => !q || `${i.title} ${i.summary ?? ""}`.toLowerCase().includes(q))
    .slice(0, limit);

  const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query ? `${query} IA tutorial` : "inteligencia artificial tutorial")}`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Youtube className="h-4 w-4 text-red-500" />
          {title}
        </h3>
        <a
          href={ytSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
        >
          Buscar no YouTube <ExternalLink className="h-3 w-3" />
        </a>
      </div>
      {videos.length > 0 && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {videos.map((v, i) => (
            <a
              key={`${v.link}-${i}`}
              href={v.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 rounded-lg border border-border/60 bg-card/60 p-3 text-xs transition-colors hover:border-primary/40 hover:bg-card"
            >
              <Youtube className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              <div className="min-w-0">
                <p className="line-clamp-2 font-medium text-foreground">{v.title}</p>
                {v.source && <p className="mt-0.5 text-[11px] text-muted-foreground">{v.source}</p>}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default YoutubeVideos;
